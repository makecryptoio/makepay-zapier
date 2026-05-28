const { baseUrl, normalizeResponse, unwrapList } = require('../utils');

const perform = async (z, bundle) => {
  const response = await z.request({
    method: 'GET',
    url: `${baseUrl(bundle)}/api/partner/v1/makepay/webhook-requests`,
    params: {
      limit: bundle.inputData.limit || 25
    }
  });
  const payload = normalizeResponse(response);

  return unwrapList(payload, ['webhookRequests', 'items', 'data']).map((item) => ({
    id: item.id || item.uid || item.requestId,
    ...item
  }));
};

module.exports = {
  key: 'new_webhook_request',
  noun: 'Webhook Request',
  display: {
    label: 'New Webhook Request',
    description: 'Triggers when MakePay records a recent webhook request.'
  },
  operation: {
    inputFields: [{ key: 'limit', label: 'Limit', type: 'integer', required: false, default: 25 }],
    perform,
    sample: {
      id: 'whr_123',
      eventType: 'payment.paid'
    }
  }
};
