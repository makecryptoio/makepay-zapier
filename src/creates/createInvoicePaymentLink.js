const { asBoolean, baseUrl, normalizeResponse } = require('../utils');

const perform = async (z, bundle) => {
  const invoiceId = encodeURIComponent(bundle.inputData.invoiceId);
  const response = await z.request({
    method: 'POST',
    url: `${baseUrl(bundle)}/api/partner/v1/makepay/bookkeeping/invoices/${invoiceId}/payment-link`,
    body: {
      sendPaymentRequestEmail: asBoolean(bundle.inputData.sendPaymentRequestEmail)
    }
  });

  return normalizeResponse(response);
};

module.exports = {
  key: 'create_invoice_payment_link',
  noun: 'Invoice Payment Link',
  display: {
    label: 'Create Invoice Payment Link',
    description: 'Creates a MakePay payment link for a bookkeeping invoice.'
  },
  operation: {
    inputFields: [
      { key: 'invoiceId', label: 'Invoice ID', required: true },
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
    }
  }
};
