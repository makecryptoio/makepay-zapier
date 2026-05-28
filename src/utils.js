const DEFAULT_BASE_URL = 'https://www.makecrypto.io';

const baseUrl = (bundle) => (bundle.authData.baseUrl || DEFAULT_BASE_URL).replace(/\/+$/, '');

const addMakePayHeaders = (request, z, bundle) => {
  request.headers = request.headers || {};
  request.headers.Accept = 'application/json';
  request.headers['Content-Type'] = request.headers['Content-Type'] || 'application/json';
  request.headers['X-MakeCrypto-Key-Id'] = bundle.authData.keyId;
  request.headers['X-MakeCrypto-Key-Secret'] = bundle.authData.keySecret;
  return request;
};

const normalizeResponse = (response) => {
  response.throwForStatus();
  return response.data || {};
};

const unwrapList = (payload, keys) => {
  if (Array.isArray(payload)) {
    return payload;
  }

  for (const key of keys) {
    if (Array.isArray(payload && payload[key])) {
      return payload[key];
    }
  }

  return [];
};

const asBoolean = (value) => value === true || value === 'true' || value === '1';

const compact = (payload) => {
  return Object.fromEntries(
    Object.entries(payload).filter(([, value]) => value !== undefined && value !== null && value !== '')
  );
};

module.exports = {
  DEFAULT_BASE_URL,
  addMakePayHeaders,
  asBoolean,
  baseUrl,
  compact,
  normalizeResponse,
  unwrapList
};
