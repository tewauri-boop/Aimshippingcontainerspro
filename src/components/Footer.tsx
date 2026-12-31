import { Mail, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/catalog';
import { PageRoute } from '../types';
import { buildWhatsAppUrl } from '../utils/orders';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const whatsappGeneralUrl = buildWhatsAppUrl(
    'Hello AIMSHIPPINGCONTAINERSPRO, I would like information on available shipping containers in Australia.'
  );

  return (
    <footer className="bg-[#080B11] text-slate-300 corrugated-surface border-t border-[#D4AF37]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand Identity */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <img
                src="/src/assets/images/aim_logo_emblem_1798679295947.jpg"
                alt="AIM Shipping Containers emblem"
                width={40}
                height={40}
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-[4px] object-cover border border-[#D4AF37]/40 shrink-0"
              />
              <p className="font-display font-extrabold text-lg tracking-wide text-white">
                AIM <span className="text-gold-gradient font-bold">Shipping Containers</span>
              </p>
            </div>
            <p className="text-sm text-slate-300/90 leading-relaxed max-w-xs">
              {BUSINESS_INFO.tagline}
            </p>
            <div className="text-xs text-slate-400 space-y-1.5 pt-2">
              <p>{BUSINESS_INFO.streetAddress}</p>
              <p>
                Holder: {BUSINESS_INFO.holderName} ·{' '}
                <a
                  href={BUSINESS_INFO.abnLookupUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#F0D78C] underline underline-offset-2 hover:text-white transition-colors"
                >
                  ABN: {BUSINESS_INFO.abn}
                </a>
              </p>
              <p>Established {BUSINESS_INFO.foundedDate}</p>
            </div>
          </div>

          {/* Column 2: Catalog & Tools */}
          <div>
            <h2 className="font-display text-base font-semibold text-[#F0D78C] mb-4">
              Catalog &amp; Tools
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'shop' })}
                  className="hover:text-[#F0D78C] transition-colors text-left"
                >
                  All Shipping Containers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ name: 'shop', categorySlug: 'new-shipping-containers' })
                  }
                  className="hover:text-[#F0D78C] transition-colors text-left"
                >
                  New Containers (10ft, 20ft, 40ft)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ name: 'shop', categorySlug: '5ft-mini-containers' })
                  }
                  className="hover:text-[#F0D78C] transition-colors text-left"
                >
                  5ft Mini Site Storage / Shed ($2,200 inc. GST)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ name: 'shop', categorySlug: '9ft-mini-containers' })
                  }
                  className="hover:text-[#F0D78C] transition-colors text-left"
                >
                  9ft Mini w/ Door &amp; Window ($3,000 inc. GST)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ name: 'shop', categorySlug: '12ft-mini-containers' })
                  }
                  className="hover:text-[#F0D78C] transition-colors text-left"
                >
                  12ft Mini Roller Door ($5,200 inc. GST)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'shop', categorySlug: 'container-homes' })}
                  className="hover:text-[#F0D78C] transition-colors text-left"
                >
                  Container Homes &amp; Cabins ($19,900+ inc. GST)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ name: 'shop', categorySlug: 'shipping-container-hire' })
                  }
                  className="hover:text-[#F0D78C] transition-colors text-left"
                >
                  Container Hire ($24.20–$46.20/wk inc. GST)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ name: 'shop', categorySlug: 'forklift-attachments-for-sale' })
                  }
                  className="hover:text-[#F0D78C] transition-colors text-left"
                >
                  Forklift Attachments &amp; Ramps ($249+)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ name: 'shop', categorySlug: 'transportable-buildings-for-sale' })
                  }
                  className="hover:text-[#F0D78C] transition-colors text-left"
                >
                  Transportable Buildings ($2,100+)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'wholesale' })}
                  className="hover:text-[#F0D78C] transition-colors text-left"
                >
                  Wholesale &amp; Fleet Orders
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'finance' })}
                  className="hover:text-[#F0D78C] transition-colors text-left"
                >
                  AUD Finance Calculator
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'invoices' })}
                  className="hover:text-[#F0D78C] transition-colors text-left"
                >
                  Australian Tax Invoices
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Company & Guides */}
          <div>
            <h2 className="font-display text-base font-semibold text-[#F0D78C] mb-4">
              Company &amp; Resources
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'about' })}
                  className="hover:text-[#F0D78C] transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'blog' })}
                  className="hover:text-[#F0D78C] transition-colors"
                >
                  Buying &amp; Site Prep Guides
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'faq' })}
                  className="hover:text-[#F0D78C] transition-colors"
                >
                  Frequently Asked Questions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'shipping-returns' })}
                  className="hover:text-[#F0D78C] transition-colors"
                >
                  Shipping &amp; Return Policies
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'track' })}
                  className="hover:text-[#F0D78C] transition-colors"
                >
                  Track an Order
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'contact' })}
                  className="hover:text-[#F0D78C] transition-colors"
                >
                  Contact Sales Desk
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Direct Dispatch & Payments */}
          <div className="space-y-3.5">
            <h2 className="font-display text-base font-semibold text-[#F0D78C] mb-4">
              Direct Sales &amp; Payment
            </h2>
            <div className="space-y-1">
              <a
                href={whatsappGeneralUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-bold text-slate-100 hover:text-[#F0D78C] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                <span>WhatsApp: {BUSINESS_INFO.whatsappDisplay}</span>
              </a>
              <p className="text-[11px] font-extrabold text-[#F0D78C] pl-6">
                Fastest Response Channel
              </p>
            </div>
            <div>
              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                className="inline-flex items-center gap-2 text-sm text-slate-200 hover:text-[#F0D78C] transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                <span>{BUSINESS_INFO.email}</span>
              </a>
            </div>
            <div className="pt-3 border-t border-[#D4AF37]/20 text-xs text-slate-400 space-y-1.5">
              <p>Currency: AUD (Tax invoices issued)</p>
              <p>Accepted: Bank Transfer · PayID · BTC · USDT</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.brandName} · ABN {BUSINESS_INFO.abn} ·{' '}
            {BUSINESS_INFO.streetAddress} ·{' '}
            <button
              type="button"
              onClick={() => onNavigate({ name: 'shipping-returns' })}
              className="text-[#F0D78C] underline underline-offset-2 hover:text-white transition-colors"
            >
              Shipping &amp; Return Policies
            </button>
          </p>
          <p className="text-left sm:text-right">
            Perth, Fremantle &amp; Bunbury WA · Melbourne, Geelong, Ballarat &amp; Bendigo VIC ·
            Brisbane, Gold Coast, Sunshine Coast, Toowoomba, Rockhampton, Townsville, Mackay &amp;
            Cairns QLD · Sydney, Newcastle &amp; Wollongong NSW · Adelaide SA · Darwin &amp; Alice
            Springs NT · Canberra ACT · Hobart &amp; Launceston TAS
          </p>
        </div>
      </div>
    </footer>
  );
}
