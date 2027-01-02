import type { FaqItem } from '../types';

/** Direct answers of 40-60 words. Rendered on the homepage and /faq, and emitted as FAQPage schema. */
export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-price',
    topic: 'Purchasing & Grading',
    question: 'How much does a 20ft or 40ft shipping container cost in Australia inc GST?',
    answer:
      'A new one-trip 20ft shipping container costs $5,500 and a new 40ft high cube costs $7,500, both in AUD inc GST. A new 10ft container is $4,300. Delivery is quoted separately because it depends on your postcode, site access and the truck needed. Pickup from a depot is free.',
  },
  {
    id: 'faq-grades',
    topic: 'Purchasing & Grading',
    question: 'What is the difference between One-Trip, Cargo Worthy, and Wind & Watertight grades?',
    answer:
      'One-trip containers have carried a single cargo load and are close to new. Cargo Worthy containers are used but still structurally fit for sea freight. Wind and Watertight containers keep weather out and suit storage, but are not certified for shipping. Our listed sale containers are new or one-trip; used grades are by enquiry.',
  },
  {
    id: 'faq-clearance',
    topic: 'Delivery & Site Access',
    question: 'How much clearance is needed for Tilt-Tray vs. Side-Loader delivery?',
    answer:
      'For tilt-tray delivery, allow at least 15 metres of straight clearance, 3.2 metres of width and 4.5 metres of height. A side-loader lifts the container off sideways, so it needs firm, level ground beside the drop zone and room for stabiliser legs. Send us site photos and we will confirm access.',
  },
  {
    id: 'faq-delivery-time',
    topic: 'Delivery & Site Access',
    question: 'How long does shipping container delivery take in Australia?',
    answer:
      'Allow one to two business days for processing and inspection. Delivery then usually takes one to three business days near a depot, two to five to major cities, three to seven nationwide, and five to ten to remote areas. We dispatch from Melbourne, Sydney, Brisbane, Adelaide and Perth, and confirm timing when you order.',
  },
  {
    id: 'faq-ground',
    topic: 'Delivery & Site Access',
    question: 'How do I prepare the ground for a shipping container?',
    answer:
      'Choose firm, level ground with good drainage. Support all four corners with concrete blocks, railway sleepers or compacted crushed rock so the doors line up and the steel stays off damp soil. Clear overhanging branches, check for powerlines, and make sure the truck can reach the spot without crossing soft ground.',
  },
  {
    id: 'faq-used',
    topic: 'Purchasing & Grading',
    question: 'Do you sell used or second-hand shipping containers?',
    answer:
      'The sale containers listed on this site are new or one-trip. Used stock changes often, so we do not publish fixed prices for it. Send us the size, the grade you need and your delivery postcode, and we will check what is available at the closest depot before giving you a written quote.',
  },
  {
    id: 'faq-hire',
    topic: 'Purchasing & Grading',
    question: 'How much is shipping container hire per week?',
    answer:
      'Container hire starts at $24.20 a week for a 10ft unit, $29.70 for a 20ft unit and $46.20 for a 40ft unit, all inc GST. Hire containers are wind and watertight with a steel lockbox. Delivery and collection are quoted to your postcode, so ask for both when comparing hire with buying.',
  },
  {
    id: 'faq-reefer',
    topic: 'Purchasing & Grading',
    question: 'Do you sell refrigerated shipping containers in Australia?',
    answer:
      'Yes. We list a 10ft refrigerated container at $5,000 AUD inc GST. It has a Thermo King cooling unit, a digital temperature controller, a stainless steel lining and an aluminium T-bar floor that helps cold air circulate. Tell us your target temperature and power supply so we can confirm it suits your use.',
  },
  {
    id: 'faq-homes',
    topic: 'Wholesale & Custom',
    question: 'How much does a shipping container home cost in Australia?',
    answer:
      'Our 20ft container cabin costs $19,900 and our 40ft one-bedroom container home costs $29,900, both in AUD inc GST. Ask for delivery, foundations, service connections and council fees to be itemised in your quote. Larger homes, including three-bedroom layouts, are quoted individually. Check planning rules with your council first, because they vary by state.',
  },
  {
    id: 'faq-payment',
    topic: 'Payments & Invoicing',
    question: 'How do I pay, and will I get a GST tax invoice?',
    answer:
      'We accept Australian bank transfer and PayID. Every order comes with a tax invoice in AUD showing GST and our ABN, 52 861 734 813. We send the invoice before you pay, so check that the business name, ABN, items and delivery address are correct before you transfer any money.',
  },
];
