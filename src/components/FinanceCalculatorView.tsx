import { Mail, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { BUSINESS_INFO, CONTAINER_PRODUCTS } from '../data/catalog';
import { buildMailtoUrl, buildWhatsAppUrl, formatAud } from '../utils/orders';
import { EmailText } from './EmailText';

const FINANCE_ELIGIBLE_PRODUCTS = CONTAINER_PRODUCTS.filter(
  (p) => !p.isQuoteOnly && p.categoryId !== 'container-hire' && p.priceAud > 0
);

export function FinanceCalculatorView() {
  const [selectedSlug, setSelectedSlug] = useState(FINANCE_ELIGIBLE_PRODUCTS[0].slug);
  const [customPrice, setCustomPrice] = useState<number>(FINANCE_ELIGIBLE_PRODUCTS[0].priceAud);
  const [depositPercent, setDepositPercent] = useState<number>(15);
  const [termMonths, setTermMonths] = useState<number>(36);
  const [annualRate, setAnnualRate] = useState<number>(8.9);
  const [frequency, setFrequency] = useState<'weekly' | 'fortnightly' | 'monthly'>('monthly');

  const handleProductPreset = (slug: string) => {
    setSelectedSlug(slug);
    const match = FINANCE_ELIGIBLE_PRODUCTS.find((p) => p.slug === slug);
    if (match) setCustomPrice(match.priceAud);
  };

  const safePrice = Math.max(1000, customPrice);
  const depositAud = Math.round((safePrice * depositPercent) / 100);
  const principal = Math.max(0, safePrice - depositAud);

  const monthlyRate = annualRate / 100 / 12;
  const monthlyPayment =
    monthlyRate === 0
      ? principal / termMonths
      : (principal * (monthlyRate * Math.pow(1 + monthlyRate, termMonths))) /
        (Math.pow(1 + monthlyRate, termMonths) - 1);

  const totalPayable = monthlyPayment * termMonths + depositAud;
  const totalInterest = Math.max(0, totalPayable - safePrice);

  const displayPayment =
    frequency === 'weekly'
      ? (monthlyPayment * 12) / 52
      : frequency === 'fortnightly'
      ? (monthlyPayment * 12) / 26
      : monthlyPayment;

  const selectedProduct = FINANCE_ELIGIBLE_PRODUCTS.find((p) => p.slug === selectedSlug);
  const whatsappMessage = [
    'Hello AIM Shipping Containers Pro,',
    'I would like to discuss finance options for a container order:',
    `- Model: ${selectedProduct ? selectedProduct.name : 'Custom Unit'} (${formatAud(safePrice)} AUD)`,
    `- Deposit: ${depositPercent}% (${formatAud(depositAud)})`,
    `- Term: ${termMonths} months`,
    `- Estimated ${frequency} repayment: ${formatAud(Math.round(displayPayment))}`,
  ].join('\n');

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="max-w-2xl space-y-2 mb-10">
        <p className="text-xs font-semibold tracking-wider text-[#8C6A1D]">
          Equipment &amp; Container Financing
        </p>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0B0F17]">
          AUD Container Finance Calculator
        </h1>
        <p className="text-sm sm:text-base text-slate-600">
          Estimate weekly, fortnightly, or monthly repayments in Australian Dollars for 5ft, 9ft,
          10ft, 12ft, 20ft, 40ft containers, forklift attachments, and transportable buildings.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Controls Column */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <label htmlFor="fin-model" className="block text-xs font-semibold text-slate-700">
              Select Container Model (or enter custom AUD price)
            </label>
            <select
              id="fin-model"
              value={selectedSlug}
              onChange={(e) => handleProductPreset(e.target.value)}
              className="w-full h-11 px-3 text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#C8A24D]"
            >
              {FINANCE_ELIGIBLE_PRODUCTS.map((p) => (
                <option key={p.id} value={p.slug}>
                  {p.name} — {formatAud(p.priceAud)} AUD
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="fin-price" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Purchase Amount (AUD)
              </label>
              <input
                id="fin-price"
                type="number"
                min={1000}
                max={250000}
                step={100}
                value={customPrice}
                onChange={(e) => setCustomPrice(Number(e.target.value) || 0)}
                className="w-full h-11 px-3 font-mono text-sm tabular-nums border border-slate-300 rounded-md focus:outline-none focus:border-[#C8A24D]"
              />
            </div>

            <div>
              <label htmlFor="fin-rate" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Indicative Interest Rate (% p.a.)
              </label>
              <input
                id="fin-rate"
                type="number"
                min={0}
                max={25}
                step={0.1}
                value={annualRate}
                onChange={(e) => setAnnualRate(Math.max(0, Number(e.target.value) || 0))}
                className="w-full h-11 px-3 font-mono text-sm tabular-nums border border-slate-300 rounded-md focus:outline-none focus:border-[#C8A24D]"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold text-slate-700">
              <label htmlFor="fin-deposit">Deposit Percentage</label>
              <span className="font-mono tabular-nums">
                {depositPercent}% ({formatAud(depositAud)})
              </span>
            </div>
            <input
              id="fin-deposit"
              type="range"
              min={0}
              max={50}
              step={5}
              value={depositPercent}
              onChange={(e) => setDepositPercent(Number(e.target.value))}
              className="w-full accent-[#D4AF37]"
            />
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-semibold text-slate-700">Repayment Term</span>
            <div className="grid grid-cols-4 gap-2">
              {[12, 24, 36, 60].map((months) => (
                <button
                  key={months}
                  type="button"
                  onClick={() => setTermMonths(months)}
                  className={`h-10 text-xs font-mono font-semibold rounded-md border transition-colors ${
                    termMonths === months
                      ? 'bg-[#0B0F17] text-[#F0D78C] border-[#0B0F17]'
                      : 'bg-white text-slate-700 border-slate-300 hover:border-[#C8A24D]'
                  }`}
                >
                  {months} mo
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-semibold text-slate-700">Payment Frequency</span>
            <div className="grid grid-cols-3 gap-2">
              {(['weekly', 'fortnightly', 'monthly'] as const).map((freq) => (
                <button
                  key={freq}
                  type="button"
                  onClick={() => setFrequency(freq)}
                  className={`h-10 text-xs font-semibold capitalize rounded-md border transition-colors ${
                    frequency === freq
                      ? 'bg-[#0B0F17] text-[#F0D78C] border-[#0B0F17]'
                      : 'bg-white text-slate-700 border-slate-300 hover:border-[#C8A24D]'
                  }`}
                >
                  {freq}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Result Summary Column */}
        <div className="lg:col-span-5 bg-[#0B0F17] text-white border border-[#D4AF37]/30 rounded-xl p-6 sm:p-8 space-y-6 corrugated-surface shadow-xl">
          <div>
            <p className="text-xs text-[#F0D78C] font-bold capitalize">
              Estimated {frequency} Repayment
            </p>
            <p className="font-mono font-bold text-4xl sm:text-5xl mt-1.5 tabular-nums text-gold-gradient">
              {formatAud(Math.round(displayPayment))}
            </p>
            <p className="text-xs text-slate-300 mt-1">AUD indicative estimate</p>
          </div>

          <dl className="space-y-3 pt-4 border-t border-white/10 text-sm">
            <div className="flex justify-between">
              <dt className="text-slate-300">Financed Principal</dt>
              <dd className="font-mono tabular-nums">{formatAud(principal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-300">Upfront Deposit ({depositPercent}%)</dt>
              <dd className="font-mono tabular-nums">{formatAud(depositAud)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-300">Estimated Total Interest</dt>
              <dd className="font-mono tabular-nums">{formatAud(Math.round(totalInterest))}</dd>
            </div>
            <div className="flex justify-between pt-3 border-t border-[#D4AF37]/25 font-semibold text-[#F0D78C]">
              <dt>Total Estimated Outlay</dt>
              <dd className="font-mono tabular-nums">{formatAud(Math.round(totalPayable))}</dd>
            </div>
          </dl>

          <div className="space-y-2.5">
            <a
              href={buildWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-shimmer w-full h-11 px-4 text-sm font-bold rounded-md inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Quote (Fastest Response)</span>
            </a>
            <a
              href={buildMailtoUrl(
                `Finance Quote Inquiry — ${selectedProduct ? selectedProduct.name : 'Custom Unit'}`,
                whatsappMessage
              )}
              className="w-full h-11 px-4 text-sm font-semibold text-[#F0D78C] border border-[#D4AF37]/50 hover:bg-white/10 rounded-md inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Email Quote (<EmailText />)</span>
            </a>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed">
            Figures shown are indicative estimates only and exclude delivery fees, GST adjustments,
            and lender establishment fees.
          </p>
        </div>
      </div>
    </section>
  );
}
