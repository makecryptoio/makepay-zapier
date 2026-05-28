const { baseUrl, normalizeResponse } = require('./utils');

const test = async (z, bundle) => {
  const response = await z.request({
    method: 'GET',
    url: `${baseUrl(bundle)}/api/partner/v1/makepay/settings`
  });

  return normalizeResponse(response);
};

module.exports = {
  type: 'custom',
  fields: [
    {
      key: 'keyId',
      label: 'MakePay Key ID',
      required: true
    },
    {
      key: 'keySecret',
      label: 'MakePay Key Secret',
      required: true,
      type: 'password'
    },
    {
      key: 'baseUrl',
      label: 'MakePay Base URL',
      required: false,
      default: 'https://www.makecrypto.io',
      helpText: 'Use the default unless MakePay support gives you another partner API host.'
    }
  ],
  test,
  connectionLabel: '{{bundle.authData.keyId}}'
};
