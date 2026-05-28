const { asBoolean, baseUrl, compact, normalizeResponse } = require('../utils');

const perform = async (z, bundle) => {
  const payload = compact({
    title: bundle.inputData.title,
    label: bundle.inputData.label,
    description: bundle.inputData.description,
    amount: bundle.inputData.amount,
    currency: bundle.inputData.currency,
    asset: bundle.inputData.asset,
    orderId: bundle.inputData.orderId,
    merchantOrderId: bundle.inputData.merchantOrderId,
    customerEmail: bundle.inputData.customerEmail,
    receiptEmail: bundle.inputData.receiptEmail,
    clientId: bundle.inputData.clientId,
    returnUrl: bundle.inputData.returnUrl,
    successUrl: bundle.inputData.successUrl,
    failureUrl: bundle.inputData.failureUrl
  });

  const response = await z.request({
    method: 'POST',
    url: `${baseUrl(bundle)}/api/partner/v1/makepay/payment-links`,
    body: {
      status: bundle.inputData.status || 'active',
      sendPaymentRequestEmail: asBoolean(bundle.inputData.sendPaymentRequestEmail),
      payload
    }
  });

  return normalizeResponse(response);
};

module.exports = {
  key: 'create_payment_link',
  noun: 'Payment Link',
  display: {
    label: 'Create Payment Link',
    description: 'Creates a MakePay payment link.'
  },
  operation: {
    inputFields: [
      { key: 'title', label: 'Title', required: true },
      { key: 'amount', label: 'Amount', required: false },
      { key: 'currency', label: 'Currency', required: false },
      { key: 'asset', label: 'Asset', required: false },
      { key: 'customerEmail', label: 'Customer Email', required: false },
      { key: 'description', label: 'Description', required: false },
      { key: 'orderId', label: 'Order ID', required: false },
      { key: 'merchantOrderId', label: 'Merchant Order ID', required: false },
      { key: 'clientId', label: 'Client ID', required: false },
      { key: 'returnUrl', label: 'Return URL', required: false },
      { key: 'successUrl', label: 'Success URL', required: false },
      { key: 'failureUrl', label: 'Failure URL', required: false },
      {
        key: 'status',
        label: 'Status',
        required: false,
        choices: { active: 'Active', draft: 'Draft' },
        default: 'active'
      },
      {
        key: 'sendPaymentRequestEmail',
        label: 'Send Payment Request Email',
        type: 'boolean',
        required: false
      }
    ],
    perform,
    sample: {
      paymentLink: {
        uid: 'pay_123',
        publicUrl: 'https://makepay.io/payment/pay_123'
      }
    },
    outputFields: [
      { key: 'paymentLink__uid', label: 'Payment Link UID' },
      { key: 'paymentLink__publicUrl', label: 'Public URL' }
    ]
  }
};
