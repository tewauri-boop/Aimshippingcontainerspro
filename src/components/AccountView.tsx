'use client';

import { LogOut, Package, Save, Shield, User as UserIcon } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import {
  fetchCustomerInquiries,
  fetchCustomerOrders,
  fetchCustomerProfile,
  formatCurrencyAud,
  saveCustomerProfile,
} from '../lib/storeDb';
import { StoreInquiry, StoreOrder } from '../types/store';
import { AuthErrorMessage, useFirebaseAuth } from './FirebaseProvider';

interface AccountViewProps {
  onGoToAdmin: () => void;
  onGoToShop: () => void;
}

export function AccountView({ onGoToAdmin, onGoToShop }: AccountViewProps) {
  const { user, authReady, isAdmin, signInWithGoogle, logOut } = useFirebaseAuth();
  const [orders, setOrders] = useState<StoreOrder[]>([]);
  const [inquiries, setInquiries] = useState<StoreInquiry[]>([]);
  const [loadingData, setLoadingData] = useState(false);

  const [displayName, setDisplayName] = useState('');
  const [phone, setPhone] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [defaultAddress, setDefaultAddress] = useState('');
  const [defaultPostcode, setDefaultPostcode] = useState('');
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    setLoadingData(true);
    setDisplayName(user.displayName || '');
    Promise.all([
      fetchCustomerProfile(user.uid),
      fetchCustomerOrders(user.uid),
      fetchCustomerInquiries(user.uid),
    ])
      .then(([profile, ordList, inqList]) => {
        if (profile) {
          setDisplayName(profile.display_name || user.displayName || '');
          setPhone(profile.phone || '');
          setCompanyName(profile.company_name || '');
          setDefaultAddress(profile.default_address || '');
          setDefaultPostcode(profile.default_postcode || '');
        }
        setOrders(ordList);
        setInquiries(inqList);
      })
      .finally(() => setLoadingData(false));
  }, [user]);

  const handleSaveProfile = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;
    await saveCustomerProfile(user.uid, {
      display_name: displayName,
      email: user.email || '',
      phone,
      company_name: companyName,
      default_address: defaultAddress,
      default_postcode: defaultPostcode,
    });
    setSaveMessage('Profile saved.');
    window.setTimeout(() => setSaveMessage(null), 2500);
  };

  if (!authReady) {
    return (
      <div className="min-h-[400px] flex items-center justify-center bg-slate-50 text-sm font-bold text-slate-500">
        Loading account…
      </div>
    );
  }

  if (!user) {
    return (
      <div className="bg-slate-50 min-h-screen py-16 px-4">
        <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-xl shadow-sm p-8 text-center space-y-5">
          <div className="w-14 h-14 rounded-full bg-slate-100 text-[#0f172a] flex items-center justify-center mx-auto">
            <UserIcon className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-black text-[#0f172a]">Customer Account</h1>
          <p className="text-sm text-[#334155]">
            Sign in with Google to view your container order history, saved delivery details, and custom quote inquiries.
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

  return (
    <div className="bg-slate-50 min-h-screen py-10 lg:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-[#0f172a] text-white rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-[#ea580c]">
              Verified Account
            </p>
            <h1 className="text-2xl sm:text-3xl font-black mt-1">
              {user.displayName || user.email}
            </h1>
            <p className="text-xs text-slate-300 mt-1">{user.email}</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {isAdmin && (
              <button
                type="button"
                onClick={onGoToAdmin}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#ea580c] hover:bg-[#c2410c] text-white text-xs font-extrabold"
              >
                <Shield className="w-4 h-4" />
                Admin Dashboard
              </button>
            )}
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Saved Profile */}
          <form
            onSubmit={handleSaveProfile}
            className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4"
          >
            <h2 className="text-lg font-black text-[#0f172a]">Saved Buyer Profile</h2>
            <div>
              <label className="block text-xs font-bold text-[#334155] mb-1">Full Name</label>
              <input
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#334155] mb-1">Company</label>
              <input
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#334155] mb-1">Phone</label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#334155] mb-1">Default Address</label>
              <input
                value={defaultAddress}
                onChange={(e) => setDefaultAddress(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#334155] mb-1">Postcode</label>
              <input
                value={defaultPostcode}
                onChange={(e) => setDefaultPostcode(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
              />
            </div>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#0f172a] hover:bg-[#1e293b] text-white text-sm font-bold"
            >
              <Save className="w-4 h-4" />
              Save Profile
            </button>
            {saveMessage && <p className="text-xs font-bold text-emerald-700 text-center">{saveMessage}</p>}
          </form>

          {/* Orders & Inquiries */}
          <div className="lg:col-span-8 space-y-6">
            <section className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-black text-[#0f172a]">Order History</h2>
                <button
                  type="button"
                  onClick={onGoToShop}
                  className="text-xs font-bold text-[#ea580c] hover:underline"
                >
                  Shop Containers
                </button>
              </div>
              {loadingData ? (
                <p className="text-sm text-slate-500">Loading your orders…</p>
              ) : orders.length === 0 ? (
                <div className="py-8 text-center text-sm text-slate-500 space-y-2">
                  <Package className="w-8 h-8 text-slate-300 mx-auto" />
                  <p>No container orders placed yet.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {orders.map((ord) => (
                    <div
                      key={ord.id}
                      className="border border-slate-200 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <p className="font-mono font-black text-sm text-[#0f172a]">
                          {ord.order_number}
                        </p>
                        <p className="text-xs text-slate-600">
                          {ord.line_items.map((i) => `${i.quantity}× ${i.sku}`).join(', ')} · {ord.delivery_method}
                        </p>
                        <div className="flex flex-wrap gap-2 pt-1">
                          <span className="px-2 py-0.5 rounded bg-slate-100 text-[#0f172a] text-[11px] font-bold">
                            {ord.order_status}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 text-[11px] font-bold">
                            {ord.payment_status}
                          </span>
                        </div>
                      </div>
                      <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2">
                        <p className="font-mono font-black text-[#0f172a]">
                          {formatCurrencyAud(ord.total_amount)}
                        </p>
                        <a
                          href={`mailto:sales%40aimshippingcontainerspro.com?subject=${encodeURIComponent(
                            `Invoice / Payment Request — Order ${ord.order_number}`
                          )}`}
                          className="text-xs font-bold text-[#ea580c] hover:underline"
                        >
                          Request Invoice
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
              <h2 className="text-lg font-black text-[#0f172a]">Custom Quote Inquiries</h2>
              {inquiries.length === 0 ? (
                <p className="text-sm text-slate-500">No bulk or modification inquiries submitted yet.</p>
              ) : (
                <div className="space-y-3">
                  {inquiries.map((inq) => (
                    <div key={inq.id} className="border border-slate-200 rounded-lg p-4 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-extrabold text-[#0f172a]">
                          {inq.quantity}× {inq.product_title}
                        </p>
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-[11px] font-bold text-[#334155]">
                          {inq.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600">{inq.modification_notes}</p>
                      {inq.admin_response && (
                        <div className="mt-2 rounded bg-emerald-50 border border-emerald-200 p-2.5 text-xs text-emerald-900">
                          <span className="font-extrabold">Reply from Sales:</span> {inq.admin_response}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
