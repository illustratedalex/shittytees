import { SITE_ORIGIN } from './site';

export const RETURN_POLICY_PATH = '/returns';
export const SHIPPING_POLICY_PATH = '/faq';
export const SHIPPING_SERVICE_ID = `${SITE_ORIGIN}${SHIPPING_POLICY_PATH}#us-standard-shipping`;
export const RETURN_POLICY_ID = `${SITE_ORIGIN}${RETURN_POLICY_PATH}#return-policy`;

/** FAQ: most orders ship within 5-7 business days via Printful. Domestic US only. */
export const HANDLING_TIME_DAYS = { minValue: 5, maxValue: 7 } as const;

/** Returns page: 30 days from receipt, unworn and unwashed, store covers return shipping. */
export const MERCHANT_RETURN_DAYS = 30;

export function merchantReturnPolicy() {
  return {
    '@type': 'MerchantReturnPolicy' as const,
    '@id': RETURN_POLICY_ID,
    applicableCountry: 'US',
    returnPolicyCountry: 'US',
    returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
    merchantReturnDays: MERCHANT_RETURN_DAYS,
    returnMethod: 'https://schema.org/ReturnByMail',
    returnFees: 'https://schema.org/FreeReturn',
    refundType: 'https://schema.org/FullRefund',
    itemCondition: 'https://schema.org/NewCondition',
    merchantReturnLink: `${SITE_ORIGIN}${RETURN_POLICY_PATH}`,
  };
}

export function offerShippingDetails() {
  return {
    '@type': 'OfferShippingDetails' as const,
    shippingDestination: {
      '@type': 'DefinedRegion' as const,
      addressCountry: 'US',
    },
    deliveryTime: {
      '@type': 'ShippingDeliveryTime' as const,
      handlingTime: {
        '@type': 'QuantitativeValue' as const,
        minValue: HANDLING_TIME_DAYS.minValue,
        maxValue: HANDLING_TIME_DAYS.maxValue,
        unitCode: 'DAY',
      },
    },
    hasShippingService: {
      '@id': SHIPPING_SERVICE_ID,
    },
  };
}

export function shippingServiceJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_ORIGIN}#organization`,
    name: 'Shitty Tees',
    url: SITE_ORIGIN,
    hasShippingService: {
      '@type': 'ShippingService',
      '@id': SHIPPING_SERVICE_ID,
      name: 'US standard shipping',
      description:
        'Domestic US shipping only. Delivery, production taxes, and handling are quoted for the destination address before payment. Most orders ship within 5-7 business days via Printful.',
      fulfillmentType: 'https://schema.org/FulfillmentTypeDelivery',
      handlingTime: {
        '@type': 'ServicePeriod',
        duration: {
          '@type': 'QuantitativeValue',
          minValue: HANDLING_TIME_DAYS.minValue,
          maxValue: HANDLING_TIME_DAYS.maxValue,
          unitCode: 'DAY',
        },
      },
      shippingConditions: [
        {
          '@type': 'ShippingConditions',
          shippingDestination: {
            '@type': 'DefinedRegion',
            addressCountry: 'US',
          },
        },
      ],
    },
  };
}

export function returnPolicyJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_ORIGIN}#organization`,
    name: 'Shitty Tees',
    url: SITE_ORIGIN,
    hasMerchantReturnPolicy: merchantReturnPolicy(),
  };
}
