import type { ContainerSize, DeliveryEstimate } from '../types/store';

/**
 * Delivery fees by postcode. The product page, cart, checkout, shipping policy and Google Merchant feed
 * all read from this file, so the fee a customer sees is always the fee they are charged.
 */

/** Size band used for the delivery fee: one rate for units up to 20ft, one for 40ft and longer. */
export function deliverySizeFor(sizes: string[]): '20ft' | '40ft' {
  return sizes.some((size) => size.includes('40') || size === '45ft') ? '40ft' : '20ft';
}

/** An option can be longer than its product, e.g. the 40ft home on the container homes page. */
export const sizeForOption = (size: ContainerSize, optionLabel = ''): ContainerSize =>
  /\b40ft\b/i.test(optionLabel) && !size.includes('40') ? '40ft' : size;

export function estimateDeliveryByPostcode(
  rawPostcode: string,
  containerSize: string = '20ft'
): DeliveryEstimate {
  const pc = rawPostcode.replace(/\D/g, '').slice(0, 4);
  const firstDigit = pc[0] || '';
  const isLarge = containerSize === '40ft' || containerSize === '40ft High Cube' || containerSize === '45ft';
  const sizeMultiplier = isLarge ? 1.35 : containerSize === '10ft' ? 0.85 : 1;

  let zoneLabel = 'Standard Australian Metro';
  let nearestDepot = 'Melbourne (VIC)';
  let baseTilt = 490;
  let baseSide = 650;
  let etaDays = '3–6 business days';

  if (firstDigit === '3' || firstDigit === '8') {
    nearestDepot = 'Melbourne (VIC)';
    zoneLabel = 'Victoria Metro / Regional';
    baseTilt = pc.startsWith('30') || pc.startsWith('31') ? 390 : 580;
    baseSide = pc.startsWith('30') || pc.startsWith('31') ? 540 : 760;
    etaDays = pc.startsWith('30') || pc.startsWith('31') ? '2–4 business days' : '4–7 business days';
  } else if (firstDigit === '4' || firstDigit === '9') {
    nearestDepot = 'Brisbane (QLD)';
    zoneLabel = 'Queensland Metro / Regional';
    baseTilt = pc.startsWith('40') || pc.startsWith('41') ? 410 : 690;
    baseSide = pc.startsWith('40') || pc.startsWith('41') ? 560 : 880;
    etaDays = pc.startsWith('40') || pc.startsWith('41') ? '2–4 business days' : '5–9 business days';
  } else if (firstDigit === '2' || firstDigit === '1') {
    nearestDepot = 'Sydney (NSW)';
    zoneLabel = 'NSW / ACT Metro & Regional';
    baseTilt = pc.startsWith('20') || pc.startsWith('21') || pc.startsWith('22') ? 430 : 660;
    baseSide = pc.startsWith('20') || pc.startsWith('21') || pc.startsWith('22') ? 590 : 850;
    etaDays = pc.startsWith('20') || pc.startsWith('21') ? '2–5 business days' : '4–8 business days';
  } else if (firstDigit === '5') {
    nearestDepot = 'Adelaide (SA)';
    zoneLabel = 'South Australia';
    baseTilt = pc.startsWith('50') || pc.startsWith('51') ? 420 : 710;
    baseSide = pc.startsWith('50') || pc.startsWith('51') ? 570 : 910;
    etaDays = pc.startsWith('50') || pc.startsWith('51') ? '2–5 business days' : '5–9 business days';
  } else if (firstDigit === '6') {
    nearestDepot = 'Perth (WA)';
    zoneLabel = 'Western Australia';
    baseTilt = pc.startsWith('60') || pc.startsWith('61') ? 440 : 820;
    baseSide = pc.startsWith('60') || pc.startsWith('61') ? 610 : 1040;
    etaDays = pc.startsWith('60') || pc.startsWith('61') ? '2–5 business days' : '6–12 business days';
  } else if (firstDigit === '7') {
    nearestDepot = 'Melbourne (VIC)';
    zoneLabel = 'Tasmania (Ferry Freight)';
    baseTilt = 1150;
    baseSide = 1380;
    etaDays = '7–12 business days';
  } else if (firstDigit === '0') {
    nearestDepot = 'Adelaide (SA)';
    zoneLabel = 'Northern Territory Linehaul';
    baseTilt = 1390;
    baseSide = 1650;
    etaDays = '8–14 business days';
  }

  return {
    postcode: pc || '3000',
    zoneLabel,
    nearestDepot,
    tiltTrayFee: Math.round((baseTilt * sizeMultiplier) / 10) * 10,
    sideLoaderFee: Math.round((baseSide * sizeMultiplier) / 10) * 10,
    depotPickupFee: 0,
    etaDays,
  };
}

export interface DeliveryZone {
  /** First and last two-digit postcode prefix, e.g. ['30', '31']. */
  from: string;
  to: string;
  label: string;
  tiltTrayFee: number;
  sideLoaderFee: number;
}

/** The postcode zones, worked out from the estimator itself so they can never disagree with it. */
export function deliveryZones(size: '20ft' | '40ft'): DeliveryZone[] {
  const zones: DeliveryZone[] = [];
  for (let n = 8; n <= 99; n++) {
    const prefix = String(n).padStart(2, '0');
    const est = estimateDeliveryByPostcode(`${prefix}00`, size);
    const last = zones[zones.length - 1];
    if (last && last.label === est.zoneLabel && last.tiltTrayFee === est.tiltTrayFee && last.sideLoaderFee === est.sideLoaderFee) {
      last.to = prefix;
    } else {
      zones.push({ from: prefix, to: prefix, label: est.zoneLabel, tiltTrayFee: est.tiltTrayFee, sideLoaderFee: est.sideLoaderFee });
    }
  }
  return zones;
}
