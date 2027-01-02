'use client';

import {
  AlertTriangle,
  Archive,
  BarChart3,
  CheckCircle2,
  Database,
  Download,
  Edit3,
  Inbox,
  Lock,
  LogOut,
  Mail,
  MessageCircle,
  Minus,
  Package,
  Plus,
  RefreshCw,
  ShieldAlert,
  Star,
  Trash2,
  Truck,
  Users,
  X,
} from 'lucide-react';
import { FormEvent, useCallback, useEffect, useMemo, useState } from 'react';
import {
  adminUpdateInquiry,
  adminUpdateOrder,
  createProduct,
  deleteProduct,
  exportOrdersToCsv,
  fetchAllCustomers,
  fetchAllInquiries,
  fetchAllOrders,
  fetchProducts,
  formatCurrencyAud,
  getEffectivePrice,
  isCatalogSeeded,
  syncCuratedYardCatalog,
  updateProduct,
} from '../lib/storeDb';
import {
  CONTAINER_CONDITIONS,
  CONTAINER_SIZES,
  ContainerCondition,
  ContainerSize,
  InquiryStatus,
  OrderStatus,
  PaymentStatus,
  STORE_DEPOTS,
  StoreCustomer,
  StoreInquiry,
  StoreOrder,
  StoreProduct,
  StoreProductInput,
} from '../types/store';
import { buildMailtoUrl, buildWhatsAppUrl } from '../utils/orders';
import { AuthErrorMessage, useFirebaseAuth } from './FirebaseProvider';
import { SafeImage } from './SafeImage';
import { productHasOptions } from '../lib/catalogBridge';
import { useStore } from './StoreContext';

type AdminTab = 'overview' | 'inventory' | 'orders' | 'inbox';

const EMPTY_PRODUCT_FORM: StoreProductInput = {
  sku: '',
  title: '',
  slug: '',
  size: '20ft',
  condition: 'New / One-Trip',
  price: 5500,
  sale_price: null,
  stock_quantity: 5,
  depot_location: 'Melbourne (VIC)',
  external_dimensions: '6.06m (L) × 2.44m (W) × 2.59m (H)',
  internal_dimensions: '5.90m (L) × 2.35m (W) × 2.39m (H)',
  door_opening: '2.34m (W) × 2.28m (H)',
  tare_weight: '2,230 kg',
  payload_capacity: '28,250 kg',
  max_gross_weight: '30,480 kg',
  cubic_capacity: '33.2 m³',
  description: '',
  image_urls: ['/src/assets/images/container_20ft_studio_1796595527093.jpg'],
  grading_checklist: ['Wind and watertight verified', 'Forklift pockets intact'],
  is_featured: false,
  is_archived: false,
};

export function AdminDashboardView() {
  const { user, authReady, isAdmin, signInWithGoogle, logOut } = useFirebaseAuth();
  const { refreshProducts } = useStore();

  const [tab, setTab] = useState<AdminTab>('overview');
  const [products, setProducts] = useState<StoreProduct[]>([]);
  const [orders, setOrders] = useState<StoreOrder[]>([]);
  const [customers, setCustomers] = useState<StoreCustomer[]>([]);
  const [inquiries, setInquiries] = useState<StoreInquiry[]>([]);
  const [seeded, setSeeded] = useState(true);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Inventory modal
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [formState, setFormState] = useState<StoreProductInput>(EMPTY_PRODUCT_FORM);
  const [imageUrlsText, setImageUrlsText] = useState(EMPTY_PRODUCT_FORM.image_urls.join('\n'));
  const [checklistText, setChecklistText] = useState(EMPTY_PRODUCT_FORM.grading_checklist.join('\n'));
  const [savingProduct, setSavingProduct] = useState(false);

  // Orders filter & edit modal
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('all');
  const [editingOrder, setEditingOrder] = useState<StoreOrder | null>(null);
  const [orderDraftStatus, setOrderDraftStatus] = useState<OrderStatus>('Pending Payment');
  const [orderDraftPayment, setOrderDraftPayment] = useState<PaymentStatus>('Pending');
  const [orderDraftDate, setOrderDraftDate] = useState('');
  const [orderDraftNotes, setOrderDraftNotes] = useState('');

  // Inquiry response modal
  const [editingInquiry, setEditingInquiry] = useState<StoreInquiry | null>(null);
  const [inquiryDraftStatus, setInquiryDraftStatus] = useState<InquiryStatus>('Quoted');
  const [inquiryDraftReply, setInquiryDraftReply] = useState('');

  const showToast = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice(null), 3200);
  };

  const loadAdminData = useCallback(async () => {
    if (!isAdmin) return;
    setLoading(true);
    setError(null);
    try {
      const [prodList, ordList, custList, inqList, seedFlag] = await Promise.all([
        fetchProducts(true),
        fetchAllOrders(),
        fetchAllCustomers(),
        fetchAllInquiries(),
        isCatalogSeeded(),
      ]);
      setProducts(prodList);
      setOrders(ordList);
      setCustomers(custList);
      setInquiries(inqList);
      setSeeded(seedFlag);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load admin operations data.');
    } finally {
      setLoading(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (isAdmin) {
      void loadAdminData();
    }
  }, [isAdmin, loadAdminData]);

  const kpis = useMemo(() => {
    const activeOrders = orders.filter((o) => o.order_status !== 'Cancelled');
    const totalRevenue = activeOrders.reduce((sum, o) => sum + (o.total_amount || 0), 0);
    const pendingOrders = orders.filter((o) => o.order_status === 'Pending Payment').length;
    const lowStockProducts = products.filter((p) => !p.is_archived && p.stock_quantity <= 2);
    const openInquiries = inquiries.filter((i) => i.status === 'New').length;
    return { totalRevenue, pendingOrders, lowStockProducts, openInquiries };
  }, [orders, products, inquiries]);

  const filteredOrders = useMemo(() => {
    if (orderStatusFilter === 'all') return orders;
    return orders.filter((o) => o.order_status === orderStatusFilter);
  }, [orders, orderStatusFilter]);

  const handleSeedCatalog = async () => {
    if (!user) return;
    setLoading(true);
    setError(null);
    try {
      const res = await syncCuratedYardCatalog(user.uid);
      if (res.addedCount === 0) {
        showToast('All 32 curated Australian yard products are already synced in Firestore.');
      } else {
        showToast(`Synced ${res.addedCount} curated Australian yard products into Firestore.`);
      }
      await loadAdminData();
      await refreshProducts(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sync failed.');
    } finally {
      setLoading(false);
    }
  };

  const openNewProductModal = () => {
    setEditingProductId(null);
    setFormState(EMPTY_PRODUCT_FORM);
    setImageUrlsText(EMPTY_PRODUCT_FORM.image_urls.join('\n'));
    setChecklistText(EMPTY_PRODUCT_FORM.grading_checklist.join('\n'));
    setProductModalOpen(true);
  };

  const openEditProductModal = (prod: StoreProduct) => {
    setEditingProductId(prod.id);
    setFormState({
      sku: prod.sku,
      title: prod.title,
      slug: prod.slug,
      size: prod.size,
      condition: prod.condition,
      price: prod.price,
      sale_price: prod.sale_price ?? null,
      stock_quantity: prod.stock_quantity,
      depot_location: prod.depot_location,
      external_dimensions: prod.external_dimensions,
      internal_dimensions: prod.internal_dimensions,
      door_opening: prod.door_opening,
      tare_weight: prod.tare_weight,
      payload_capacity: prod.payload_capacity,
      max_gross_weight: prod.max_gross_weight,
      cubic_capacity: prod.cubic_capacity,
      description: prod.description,
      image_urls: prod.image_urls,
      grading_checklist: prod.grading_checklist,
      is_featured: prod.is_featured,
      is_archived: prod.is_archived,
    });
    setImageUrlsText(prod.image_urls.join('\n'));
    setChecklistText(prod.grading_checklist.join('\n'));
    setProductModalOpen(true);
  };

  const handleSaveProduct = async (e: FormEvent) => {
    e.preventDefault();
    setSavingProduct(true);
    setError(null);
    const payload: StoreProductInput = {
      ...formState,
      slug:
        formState.slug.trim() ||
        formState.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, ''),
      image_urls: imageUrlsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 10),
      grading_checklist: checklistText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 20),
    };
    if (payload.image_urls.length === 0) {
      payload.image_urls = ['/src/assets/images/container_20ft_studio_1796595527093.jpg'];
    }

    try {
      if (editingProductId) {
        await updateProduct(editingProductId, payload);
        showToast('Product updated in Firestore.');
      } else {
        await createProduct(payload);
        showToast('New container SKU added to Firestore.');
      }
      setProductModalOpen(false);
      await loadAdminData();
      await refreshProducts(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save product.');
    } finally {
      setSavingProduct(false);
    }
  };

  const adjustStock = async (prod: StoreProduct, delta: number) => {
    const nextStock = Math.max(0, prod.stock_quantity + delta);
    try {
      await updateProduct(prod.id, { stock_quantity: nextStock });
      setProducts((prev) =>
        prev.map((p) => (p.id === prod.id ? { ...p, stock_quantity: nextStock } : p))
      );
      void refreshProducts(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Stock update failed.');
    }
  };

  const toggleFeatured = async (prod: StoreProduct) => {
    try {
      await updateProduct(prod.id, { is_featured: !prod.is_featured });
      setProducts((prev) =>
        prev.map((p) => (p.id === prod.id ? { ...p, is_featured: !prod.is_featured } : p))
      );
      void refreshProducts(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Update failed.');
    }
  };

  const toggleArchive = async (prod: StoreProduct) => {
    try {
      await updateProduct(prod.id, { is_archived: !prod.is_archived });
      await loadAdminData();
      await refreshProducts(false);
      showToast(prod.is_archived ? 'Container restored to catalog.' : 'Container archived.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Archive toggle failed.');
    }
  };

  const handleDeleteProduct = async (prod: StoreProduct) => {
    try {
      await deleteProduct(prod.id);
      await loadAdminData();
      await refreshProducts(false);
      showToast(`Deleted ${prod.sku}.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed.');
    }
  };

  const openOrderEditor = (order: StoreOrder) => {
    setEditingOrder(order);
    setOrderDraftStatus(order.order_status);
    setOrderDraftPayment(order.payment_status);
    setOrderDraftDate(order.delivery_date || '');
    setOrderDraftNotes(order.tracking_notes || '');
  };

  const handleSaveOrder = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingOrder) return;
    try {
      await adminUpdateOrder(editingOrder, {
        order_status: orderDraftStatus,
        payment_status: orderDraftPayment,
        delivery_date: orderDraftDate,
        tracking_notes: orderDraftNotes,
      });
      setEditingOrder(null);
      await loadAdminData();
      showToast(`Updated order ${editingOrder.order_number}.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Order update failed.');
    }
  };

  const openInquiryEditor = (inq: StoreInquiry) => {
    setEditingInquiry(inq);
    setInquiryDraftStatus(inq.status);
    setInquiryDraftReply(inq.admin_response || '');
  };

  const handleSaveInquiry = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingInquiry) return;
    try {
      await adminUpdateInquiry(editingInquiry, inquiryDraftStatus, inquiryDraftReply);
      setEditingInquiry(null);
      await loadAdminData();
      showToast('Quote inquiry response saved.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Inquiry update failed.');
    }
  };

  if (!authReady) {
    return (
      <div className="min-h-[480px] flex items-center justify-center bg-slate-50 text-sm font-bold text-slate-500">
        Verifying access…
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-xl shadow-sm p-8 text-center space-y-5">
          <div className="w-14 h-14 rounded-full bg-[#0f172a] text-[#ea580c] flex items-center justify-center mx-auto">
            <Lock className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-black text-[#0f172a]">Admin Operations Sign-In</h1>
          <p className="text-sm text-[#334155]">
            This internal dashboard is restricted to authorized AIM Shipping Containers Pro administrators.
          </p>
          <button
            type="button"
            onClick={() => void signInWithGoogle()}
            className="w-full py-3 rounded-lg bg-[#ea580c] hover:bg-[#c2410c] text-white text-sm font-extrabold"
          >
            Sign In with Google
          </button>
          <AuthErrorMessage />
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-xl shadow-sm p-8 text-center space-y-5">
          <div className="w-14 h-14 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-black text-[#0f172a]">Access Restricted</h1>
          <p className="text-sm text-[#334155]">
            Signed in as <span className="font-mono font-bold">{user.email}</span>, which does not have administrator privileges.
          </p>
          <button
            type="button"
            onClick={() => void logOut()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0f172a] text-white text-sm font-bold"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 pb-16">
      {/* Admin Top Header */}
      <div className="bg-[#0f172a] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#ea580c]">
              Internal Operations Console
            </p>
            <h1 className="text-2xl sm:text-3xl font-black mt-0.5">
              AIM Shipping Containers Pro — Admin
            </h1>
            <p className="text-xs text-slate-400 mt-1">Signed in as {user.email}</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => void handleSeedCatalog()}
              disabled={loading}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#ea580c] hover:bg-[#c2410c] text-white text-xs font-extrabold"
            >
              <Database className="w-4 h-4" />
              Sync Curated Catalog (32)
            </button>
            <button
              type="button"
              onClick={() => void loadAdminData()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#334155] hover:bg-slate-600 text-white text-xs font-bold"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <button
              type="button"
              onClick={() => void logOut()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex overflow-x-auto gap-1">
          {[
            { id: 'overview' as AdminTab, label: 'Overview & KPIs', icon: BarChart3 },
            { id: 'inventory' as AdminTab, label: `Inventory (${products.length})`, icon: Package },
            { id: 'orders' as AdminTab, label: `Orders (${orders.length})`, icon: Truck },
            { id: 'inbox' as AdminTab, label: `Quotes & Customers (${inquiries.length})`, icon: Inbox },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-bold border-b-2 whitespace-nowrap transition-colors ${
                  tab === t.id
                    ? 'border-[#ea580c] text-white'
                    : 'border-transparent text-slate-400 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {notice && (
          <div className="flex items-center gap-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 text-sm font-bold">
            <CheckCircle2 className="w-4 h-4" />
            <span>{notice}</span>
          </div>
        )}
        {error && (
          <div className="flex items-center gap-2 rounded-lg bg-red-50 border border-red-200 text-red-800 px-4 py-3 text-sm font-bold">
            <AlertTriangle className="w-4 h-4" />
            <span>{error}</span>
          </div>
        )}

        {/* OVERVIEW TAB */}
        {tab === 'overview' && (
          <div className="space-y-6">
            {!seeded && products.length === 0 && (
              <div className="bg-orange-50 border border-orange-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-base font-black text-[#0f172a]">Firestore Catalog Is Empty</h2>
                  <p className="text-sm text-[#334155]">
                    Click once to populate the database with all 32 curated Australian yard products (exact photos, pricing, specs, containers, homes, hire, forklift attachments &amp; transportable buildings).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void handleSeedCatalog()}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#ea580c] hover:bg-[#c2410c] text-white text-sm font-extrabold whitespace-nowrap"
                >
                  <Database className="w-4 h-4" />
                  Sync All 32 Products
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                <p className="text-xs font-bold uppercase text-slate-500">Total Revenue (AUD)</p>
                <p className="text-2xl font-black font-mono text-[#0f172a] mt-2">
                  {formatCurrencyAud(kpis.totalRevenue)}
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                <p className="text-xs font-bold uppercase text-slate-500">Pending Payment Orders</p>
                <p className="text-2xl font-black font-mono text-[#ea580c] mt-2">
                  {kpis.pendingOrders}
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                <p className="text-xs font-bold uppercase text-slate-500">Low-Stock Alerts (≤ 2)</p>
                <p className="text-2xl font-black font-mono text-amber-600 mt-2">
                  {kpis.lowStockProducts.length}
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
                <p className="text-xs font-bold uppercase text-slate-500">New Quote Inquiries</p>
                <p className="text-2xl font-black font-mono text-[#0f172a] mt-2">
                  {kpis.openInquiries}
                </p>
              </div>
            </div>

            {kpis.lowStockProducts.length > 0 && (
              <section className="bg-white border border-amber-200 rounded-xl p-6 shadow-sm space-y-3">
                <h2 className="text-sm font-black uppercase tracking-wide text-amber-800 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  Low-Stock Container Alerts
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {kpis.lowStockProducts.map((p) => (
                    <div key={p.id} className="border border-amber-200 bg-amber-50/50 rounded-lg p-3 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs font-mono font-bold text-slate-600">{p.sku}</p>
                        <p className="text-xs font-extrabold text-[#0f172a] truncate">{p.title}</p>
                      </div>
                      <span className="px-2 py-1 rounded bg-amber-500 text-white text-xs font-mono font-black shrink-0">
                        {p.stock_quantity} left
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                <h2 className="text-base font-black text-[#0f172a]">Recent Orders</h2>
                <button
                  type="button"
                  onClick={() => setTab('orders')}
                  className="text-xs font-bold text-[#ea580c] hover:underline"
                >
                  Manage all orders →
                </button>
              </div>
              {orders.length === 0 ? (
                <p className="p-6 text-sm text-slate-500">No customer orders recorded yet.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-slate-50 text-xs uppercase text-[#334155]">
                      <tr>
                        <th className="py-3 px-4 text-left">Order</th>
                        <th className="py-3 px-4 text-left">Customer</th>
                        <th className="py-3 px-4 text-left">Delivery</th>
                        <th className="py-3 px-4 text-left">Status</th>
                        <th className="py-3 px-4 text-right">Total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {orders.slice(0, 6).map((ord) => (
                        <tr key={ord.id} className="hover:bg-slate-50">
                          <td className="py-3 px-4 font-mono font-bold text-[#0f172a]">{ord.order_number}</td>
                          <td className="py-3 px-4 font-semibold text-[#334155]">{ord.customer_name}</td>
                          <td className="py-3 px-4 text-xs text-slate-600">{ord.delivery_method}</td>
                          <td className="py-3 px-4">
                            <span className="px-2 py-0.5 rounded bg-slate-100 text-[11px] font-bold text-[#0f172a]">
                              {ord.order_status}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right font-mono font-bold text-[#0f172a]">
                            {formatCurrencyAud(ord.total_amount)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </div>
        )}

        {/* INVENTORY TAB */}
        {tab === 'inventory' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-black text-[#0f172a]">Container Inventory &amp; SKUs</h2>
              <button
                type="button"
                onClick={openNewProductModal}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#ea580c] hover:bg-[#c2410c] text-white text-xs font-extrabold"
              >
                <Plus className="w-4 h-4" />
                Add Container SKU
              </button>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 text-xs uppercase text-[#334155] border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4 text-left">Container</th>
                    <th className="py-3 px-4 text-left">Size / Grade</th>
                    <th className="py-3 px-4 text-left">Depot</th>
                    <th className="py-3 px-4 text-right">Price</th>
                    <th className="py-3 px-4 text-center">Stock</th>
                    <th className="py-3 px-4 text-center">Featured</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {products.map((p) => (
                    <tr key={p.id} className={p.is_archived ? 'bg-slate-50 opacity-60' : 'hover:bg-slate-50'}>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-9 rounded overflow-hidden bg-slate-200 shrink-0">
                            <SafeImage src={p.image_urls[0]} alt={p.title} className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <p className="font-mono text-[11px] font-bold text-slate-500">{p.sku}</p>
                            <p className="font-bold text-[#0f172a] max-w-[240px] truncate">{p.title}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-xs">
                        <p className="font-bold text-[#0f172a]">{p.size}</p>
                        <p className="text-slate-500">{p.condition}</p>
                      </td>
                      <td className="py-3 px-4 text-xs font-semibold text-[#334155]">{p.depot_location}</td>
                      <td className="py-3 px-4 text-right font-mono">
                        <p className="font-bold text-[#0f172a]">{formatCurrencyAud(getEffectivePrice(p))}</p>
                        {p.sale_price && p.sale_price < p.price && (
                          <p className="text-[11px] text-slate-400 line-through">{formatCurrencyAud(p.price)}</p>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        <div className="inline-flex items-center border border-slate-300 rounded bg-white">
                          <button
                            type="button"
                            onClick={() => void adjustStock(p, -1)}
                            className="p-1 hover:bg-slate-100"
                            aria-label="Decrease stock"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span
                            className={`w-8 text-center font-mono text-xs font-black ${
                              p.stock_quantity <= 2 ? 'text-amber-600' : 'text-[#0f172a]'
                            }`}
                          >
                            {p.stock_quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => void adjustStock(p, 1)}
                            className="p-1 hover:bg-slate-100"
                            aria-label="Increase stock"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <button
                          type="button"
                          onClick={() => void toggleFeatured(p)}
                          aria-label="Toggle featured"
                          className={`p-1.5 rounded-full ${
                            p.is_featured ? 'text-amber-500 bg-amber-50' : 'text-slate-300 hover:text-slate-500'
                          }`}
                        >
                          <Star className="w-4 h-4 fill-current" />
                        </button>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="inline-flex gap-1">
                          <button
                            type="button"
                            onClick={() => openEditProductModal(p)}
                            className="p-1.5 rounded hover:bg-slate-200 text-[#0f172a]"
                            title="Edit SKU"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => void toggleArchive(p)}
                            className="p-1.5 rounded hover:bg-slate-200 text-slate-600"
                            title={p.is_archived ? 'Restore' : 'Archive'}
                          >
                            <Archive className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleDeleteProduct(p)}
                            className="p-1.5 rounded hover:bg-red-100 text-red-600"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {products.length === 0 && (
                    <tr>
                      <td colSpan={7} className="py-10 text-center text-sm text-slate-500">
                        No products in Firestore yet. Click &ldquo;Seed 10 Container SKUs&rdquo; above or add a new SKU.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ORDERS TAB */}
        {tab === 'orders' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <h2 className="text-lg font-black text-[#0f172a]">Order Fulfillment</h2>
                <select
                  value={orderStatusFilter}
                  onChange={(e) => setOrderStatusFilter(e.target.value)}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-[#0f172a]"
                >
                  <option value="all">All Statuses</option>
                  {['Pending Payment', 'Confirmed', 'Scheduled for Dispatch', 'Delivered', 'Cancelled'].map(
                    (s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    )
                  )}
                </select>
              </div>
              <button
                type="button"
                disabled={filteredOrders.length === 0}
                onClick={() => exportOrdersToCsv(filteredOrders)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0f172a] hover:bg-[#1e293b] disabled:bg-slate-300 text-white text-xs font-bold"
              >
                <Download className="w-4 h-4" />
                Export CSV ({filteredOrders.length})
              </button>
            </div>

            <div className="space-y-3">
              {filteredOrders.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-xl p-10 text-center text-sm text-slate-500">
                  No orders matching this status filter.
                </div>
              ) : (
                filteredOrders.map((ord) => (
                  <div
                    key={ord.id}
                    className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono font-black text-sm text-[#0f172a]">
                          {ord.order_number}
                        </span>
                        <span className="px-2.5 py-0.5 rounded bg-[#0f172a] text-white text-[11px] font-bold">
                          {ord.order_status}
                        </span>
                        <span className="px-2.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[11px] font-bold">
                          {ord.payment_status}
                        </span>
                      </div>
                      <p className="text-sm font-bold text-[#0f172a]">
                        {ord.customer_name} ·{' '}
                        <span className="font-normal text-slate-600">{ord.customer_email}</span> ·{' '}
                        <span className="font-mono text-xs text-slate-500">{ord.customer_phone}</span>
                      </p>
                      <p className="text-xs text-[#334155]">
                        <strong>{ord.delivery_method}</strong> to {ord.delivery_address} {ord.delivery_postcode}
                        {ord.delivery_date ? ` · Scheduled: ${ord.delivery_date}` : ''}
                      </p>
                      {ord.site_access_notes && (
                        <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded px-2.5 py-1.5">
                          <span className="font-bold">Site Access:</span> {ord.site_access_notes}
                        </p>
                      )}
                      <p className="text-xs font-mono text-slate-500">
                        {ord.line_items.map((i) => `${i.quantity}× ${i.sku}`).join(' · ')}
                      </p>
                    </div>
                      <div className="flex flex-wrap lg:flex-col items-center lg:items-end justify-between gap-2 shrink-0">
                        <p className="text-xl font-black font-mono text-[#0f172a]">
                          {formatCurrencyAud(ord.total_amount)}
                        </p>
                        <div className="flex flex-wrap gap-2 justify-end">
                          <a
                            href={`mailto:${encodeURIComponent(ord.customer_email)}?subject=${encodeURIComponent(
                              `Payment & Invoice Details — Order ${ord.order_number}`
                            )}&body=${encodeURIComponent(
                              `Hi ${ord.customer_name},\n\nThank you for your order ${ord.order_number} (${formatCurrencyAud(ord.total_amount)} AUD inc. GST).\n\nItems:\n${ord.line_items
                                .map((i) => `- ${i.quantity}x ${i.title} (${i.sku})`)
                                .join('\n')}\n\nPlease find your payment instructions attached or reply to confirm remittance.\n\nRegards,\nAIM Shipping Containers Pro`
                            )}`}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-[#0f172a] text-xs font-bold"
                          >
                            <Mail className="w-3.5 h-3.5 text-[#ea580c]" />
                            Email Invoice
                          </a>
                          <button
                            type="button"
                            onClick={() => openOrderEditor(ord)}
                            className="px-4 py-2 rounded-lg bg-[#ea580c] hover:bg-[#c2410c] text-white text-xs font-extrabold"
                          >
                            Update Status / Dispatch
                          </button>
                        </div>
                      </div>
                    </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* INBOX & CUSTOMERS TAB */}
        {tab === 'inbox' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <section className="lg:col-span-7 space-y-4">
              <h2 className="text-lg font-black text-[#0f172a]">Bulk &amp; Modification Quote Inbox</h2>
              {inquiries.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-xl p-8 text-sm text-slate-500 text-center">
                  No quote inquiries yet.
                </div>
              ) : (
                inquiries.map((inq) => (
                  <div key={inq.id} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-mono font-bold text-slate-500">{inq.product_sku}</p>
                        <h3 className="text-sm font-extrabold text-[#0f172a]">
                          {inq.quantity}× {inq.product_title}
                        </h3>
                        <p className="text-xs text-[#334155]">
                          {inq.customer_name} {inq.company_name ? `(${inq.company_name})` : ''} · Postcode {inq.delivery_postcode}
                        </p>
                      </div>
                      <span className="px-2.5 py-0.5 rounded bg-slate-100 text-[11px] font-bold text-[#0f172a]">
                        {inq.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-700 bg-slate-50 rounded p-3 border border-slate-200">
                      {inq.modification_notes}
                    </p>
                    {inq.admin_response && (
                      <p className="text-xs text-emerald-900 bg-emerald-50 rounded p-2.5 border border-emerald-200">
                        <span className="font-bold">Saved Response:</span> {inq.admin_response}
                      </p>
                    )}
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => openInquiryEditor(inq)}
                        className="px-3.5 py-2 rounded-lg bg-[#0f172a] text-white text-xs font-bold"
                      >
                        Respond &amp; Update Status
                      </button>
                      <a
                        href={buildMailtoUrl(`Re: Quote for ${inq.quantity}x ${inq.product_title}`)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 text-xs font-bold text-[#0f172a]"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#ea580c]" />
                        Email
                      </a>
                      <a
                        href={buildWhatsAppUrl(`Hi ${inq.customer_name}, following up on your quote for ${inq.quantity}x ${inq.product_title}.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 text-xs font-bold text-[#0f172a]"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                ))
              )}
            </section>

            <section className="lg:col-span-5 space-y-4">
              <h2 className="text-lg font-black text-[#0f172a] flex items-center gap-2">
                <Users className="w-5 h-5 text-[#ea580c]" />
                Saved Customers ({customers.length})
              </h2>
              <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200 shadow-sm">
                {customers.length === 0 ? (
                  <p className="p-6 text-sm text-slate-500">No saved customer profiles yet.</p>
                ) : (
                  customers.map((c) => (
                    <div key={c.id} className="p-4 text-xs space-y-1">
                      <p className="font-extrabold text-sm text-[#0f172a]">{c.display_name || 'Buyer'}</p>
                      <p className="text-[#334155]">{c.email}</p>
                      <p className="text-slate-500">
                        {c.phone || 'No phone'} {c.company_name ? `· ${c.company_name}` : ''}
                      </p>
                      {c.default_address && (
                        <p className="text-slate-500">
                          {c.default_address} {c.default_postcode}
                        </p>
                      )}
                    </div>
                  ))
                )}
              </div>
            </section>
          </div>
        )}
      </div>

      {/* Product Add/Edit Modal */}
      {productModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-[#0f172a]/70 backdrop-blur-sm" onClick={() => setProductModalOpen(false)} />
          <div className="relative bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-7 shadow-2xl z-10">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl font-black text-[#0f172a]">
                {editingProductId ? 'Edit Container SKU' : 'Add New Container SKU'}
              </h2>
              <button type="button" onClick={() => setProductModalOpen(false)} className="p-1.5 rounded-lg hover:bg-slate-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveProduct} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1">SKU *</label>
                  <input required value={formState.sku} onChange={(e) => setFormState({ ...formState, sku: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1">Depot Location *</label>
                  <select value={formState.depot_location} onChange={(e) => setFormState({ ...formState, depot_location: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm">
                    {STORE_DEPOTS.map((d) => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#334155] mb-1">Title *</label>
                <input required value={formState.title} onChange={(e) => setFormState({ ...formState, title: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1">Size</label>
                  <select value={formState.size} onChange={(e) => setFormState({ ...formState, size: e.target.value as ContainerSize })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm">
                    {CONTAINER_SIZES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1">Condition</label>
                  <select value={formState.condition} onChange={(e) => setFormState({ ...formState, condition: e.target.value as ContainerCondition })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm">
                    {CONTAINER_CONDITIONS.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <p className="text-xs text-slate-600">
                {productHasOptions(formState.sku)
                  ? 'This product has several options with their own prices, set in the site catalogue. The price below is not used. Stock is.'
                  : 'Price, sale price and stock reach the product page, search data and Google feed within about 5 minutes.'}
              </p>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1">Price (AUD) *</label>
                  <input type="number" min={0} required value={formState.price} onChange={(e) => setFormState({ ...formState, price: Number(e.target.value) })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1">Sale Price</label>
                  <input type="number" min={0} value={formState.sale_price ?? ''} onChange={(e) => setFormState({ ...formState, sale_price: e.target.value ? Number(e.target.value) : null })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1">Stock Qty *</label>
                  <input type="number" min={0} required value={formState.stock_quantity} onChange={(e) => setFormState({ ...formState, stock_quantity: Number(e.target.value) })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1">External Dimensions</label>
                  <input value={formState.external_dimensions} onChange={(e) => setFormState({ ...formState, external_dimensions: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1">Internal Dimensions</label>
                  <input value={formState.internal_dimensions} onChange={(e) => setFormState({ ...formState, internal_dimensions: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#334155] mb-1">Description</label>
                <textarea rows={3} value={formState.description} onChange={(e) => setFormState({ ...formState, description: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1">Image URLs (one per line)</label>
                  <textarea rows={3} value={imageUrlsText} onChange={(e) => setImageUrlsText(e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-mono" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1">Grading Checklist (one per line)</label>
                  <textarea rows={3} value={checklistText} onChange={(e) => setChecklistText(e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs" />
                </div>
              </div>
              <div className="flex items-center gap-6">
                <label className="flex items-center gap-2 text-sm font-bold text-[#0f172a]">
                  <input type="checkbox" checked={formState.is_featured} onChange={(e) => setFormState({ ...formState, is_featured: e.target.checked })} />
                  Featured SKU
                </label>
                <label className="flex items-center gap-2 text-sm font-bold text-[#0f172a]">
                  <input type="checkbox" checked={formState.is_archived} onChange={(e) => setFormState({ ...formState, is_archived: e.target.checked })} />
                  Archived
                </label>
              </div>
              <button type="submit" disabled={savingProduct} className="w-full py-3 rounded-lg bg-[#ea580c] hover:bg-[#c2410c] text-white text-sm font-extrabold">
                {savingProduct ? 'Saving…' : editingProductId ? 'Save Changes' : 'Create Product'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Order Edit Modal */}
      {editingOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-[#0f172a]/70 backdrop-blur-sm" onClick={() => setEditingOrder(null)} />
          <div className="relative bg-white rounded-xl max-w-md w-full p-6 shadow-2xl z-10 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-black text-[#0f172a] font-mono">{editingOrder.order_number}</h2>
              <button type="button" onClick={() => setEditingOrder(null)} className="p-1.5 rounded-lg hover:bg-slate-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveOrder} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#334155] mb-1">Order Status</label>
                <select value={orderDraftStatus} onChange={(e) => setOrderDraftStatus(e.target.value as OrderStatus)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold">
                  {(['Pending Payment', 'Confirmed', 'Scheduled for Dispatch', 'Delivered', 'Cancelled'] as OrderStatus[]).map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#334155] mb-1">Payment Status</label>
                <select value={orderDraftPayment} onChange={(e) => setOrderDraftPayment(e.target.value as PaymentStatus)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold">
                  {(['Pending', 'Awaiting Wire', 'Paid', 'Refunded'] as PaymentStatus[]).map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#334155] mb-1">Scheduled Delivery Date</label>
                <input type="date" value={orderDraftDate} onChange={(e) => setOrderDraftDate(e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono" />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#334155] mb-1">Driver / Tracking Notes (visible to customer)</label>
                <textarea rows={3} value={orderDraftNotes} onChange={(e) => setOrderDraftNotes(e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
              </div>
              <button type="submit" className="w-full py-3 rounded-lg bg-[#ea580c] text-white text-sm font-extrabold">
                Save &amp; Sync Tracking
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Inquiry Reply Modal */}
      {editingInquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-[#0f172a]/70 backdrop-blur-sm" onClick={() => setEditingInquiry(null)} />
          <div className="relative bg-white rounded-xl max-w-md w-full p-6 shadow-2xl z-10 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-black text-[#0f172a]">Respond to Inquiry</h2>
              <button type="button" onClick={() => setEditingInquiry(null)} className="p-1.5 rounded-lg hover:bg-slate-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveInquiry} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#334155] mb-1">Status</label>
                <select value={inquiryDraftStatus} onChange={(e) => setInquiryDraftStatus(e.target.value as InquiryStatus)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold">
                  {(['New', 'Quoted', 'Follow-Up', 'Closed'] as InquiryStatus[]).map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#334155] mb-1">Quote / Admin Response Note</label>
                <textarea rows={4} value={inquiryDraftReply} onChange={(e) => setInquiryDraftReply(e.target.value)} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder="Include pricing, lead time, or modification details..." />
              </div>
              <button type="submit" className="w-full py-3 rounded-lg bg-[#ea580c] text-white text-sm font-extrabold">
                Save Response
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
