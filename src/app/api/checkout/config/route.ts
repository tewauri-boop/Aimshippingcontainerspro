import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    directPaymentEnabled: false,
    supportedMethods: ['Bank Wire / Invoice', 'Email Invoice'],
    currency: 'AUD',
    paymentNote:
      'No direct online payment is collected on this site. Payment instructions are sent via email or official GST invoice.',
  });
}
