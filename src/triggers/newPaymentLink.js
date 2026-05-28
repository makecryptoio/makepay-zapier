const { baseUrl, normalizeResponse, unwrapList } = require('../utils');

const perform = async (z, bundle) => {
  const response = await z.request({
    method: 'GET',
    url: `${baseUrl(bundle)}/api/partner/v1/makepay/payment-links`,
    params: {
      limit: bundle.inputData.limit || 25,
      status: bundle.inputData.status || undefined
    }
  });
  const payload = normalizeResponse(response);

  return unwrapList(payload, ['paymentLinks', 'items', 'data']).map((item) => ({
    id: item.uid || item.id,
    ...item
  }));
};

module.exports = {
  key: 'new_payment_link',
  noun: 'Payment Link',
  display: {
    label: 'New or Updated Payment Link',
    description: 'Triggers when MakePay returns a recent payment link.'
  },
  operation: {
    inputFields: [
      {
        key: 'status',
        label: 'Status Filter',
        required: false,
        choices: {
          active: 'Active',
          paid: 'Paid',
          failed: 'Failed',
          expired: 'Expired'
        }
      },
      { key: 'limit', label: 'Limit', type: 'integer', required: false, default: 25 }
    ],
    perform,
    sample: {
      id: 'pay_123',
      uid: 'pay_123',
      status: 'paid'
    }
  }
};
