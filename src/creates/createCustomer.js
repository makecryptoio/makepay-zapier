const { baseUrl, compact, normalizeResponse } = require('../utils');

const perform = async (z, bundle) => {
  const response = await z.request({
    method: 'POST',
    url: `${baseUrl(bundle)}/api/partner/v1/makepay/customers`,
    body: compact({
      email: bundle.inputData.email,
      customerEmail: bundle.inputData.customerEmail,
      name: bundle.inputData.name,
      clientId: bundle.inputData.clientId
    })
  });

  return normalizeResponse(response);
};

module.exports = {
  key: 'create_customer',
  noun: 'Customer',
  display: {
    label: 'Create or Update Customer',
    description: 'Creates or updates a MakePay customer record.'
  },
  operation: {
    inputFields: [
      { key: 'email', label: 'Email', required: false },
      { key: 'customerEmail', label: 'Customer Email', required: false },
      { key: 'name', label: 'Name', required: false },
      { key: 'clientId', label: 'Client ID', required: false }
    ],
    perform,
    sample: {
      customer: {
        id: 'cus_123',
        email: 'buyer@example.com'
      }
    }
  }
};
