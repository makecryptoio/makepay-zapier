const { baseUrl, normalizeResponse } = require('../utils');

const perform = async (z, bundle) => {
  const uid = encodeURIComponent(bundle.inputData.uid);
  const response = await z.request({
    method: 'GET',
    url: `${baseUrl(bundle)}/api/partner/v1/makepay/payment-links/${uid}`
  });

  return [normalizeResponse(response)];
};

module.exports = {
  key: 'find_payment_link',
  noun: 'Payment Link',
  display: {
    label: 'Find Payment Link',
    description: 'Finds a MakePay payment link by UID.'
  },
  operation: {
    inputFields: [{ key: 'uid', label: 'Payment Link UID', required: true }],
    perform,
    sample: {
      paymentLink: {
        uid: 'pay_123',
        status: 'paid'
      }
    }
  }
};
