const { baseUrl, compact, normalizeResponse } = require('../utils');

const perform = async (z, bundle) => {
  const response = await z.request({
    method: 'POST',
    url: `${baseUrl(bundle)}/api/partner/v1/makepay/bookkeeping/invoices`,
    body: compact({
      invoiceNumber: bundle.inputData.invoiceNumber,
      customerEmail: bundle.inputData.customerEmail,
      customerName: bundle.inputData.customerName,
      amount: bundle.inputData.amount,
      currency: bundle.inputData.currency,
      dueDate: bundle.inputData.dueDate,
      description: bundle.inputData.description
    })
  });

  return normalizeResponse(response);
};

module.exports = {
  key: 'create_bookkeeping_invoice',
  noun: 'Bookkeeping Invoice',
  display: {
    label: 'Create Bookkeeping Invoice',
    description: 'Creates a MakePay bookkeeping invoice.'
  },
  operation: {
    inputFields: [
      { key: 'invoiceNumber', label: 'Invoice Number', required: false },
      { key: 'customerEmail', label: 'Customer Email', required: false },
      { key: 'customerName', label: 'Customer Name', required: false },
      { key: 'amount', label: 'Amount', required: false },
      { key: 'currency', label: 'Currency', required: false },
      { key: 'dueDate', label: 'Due Date', required: false },
      { key: 'description', label: 'Description', required: false }
    ],
    perform,
    sample: {
      invoice: {
        id: 'inv_123',
        invoiceNumber: 'INV-1042'
      }
    }
  }
};
