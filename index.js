const zapier = require('zapier-platform-core');

const authentication = require('./src/authentication');
const createBookkeepingInvoice = require('./src/creates/createBookkeepingInvoice');
const createCustomer = require('./src/creates/createCustomer');
const createInvoicePaymentLink = require('./src/creates/createInvoicePaymentLink');
const createPaymentLink = require('./src/creates/createPaymentLink');
const findPaymentLink = require('./src/searches/findPaymentLink');
const newPaymentLink = require('./src/triggers/newPaymentLink');
const newWebhookRequest = require('./src/triggers/newWebhookRequest');
const { addMakePayHeaders } = require('./src/utils');

module.exports = {
  version: require('./package.json').version,
  platformVersion: zapier.version,
  authentication,
  beforeRequest: [addMakePayHeaders],
  creates: {
    [createPaymentLink.key]: createPaymentLink,
    [createCustomer.key]: createCustomer,
    [createBookkeepingInvoice.key]: createBookkeepingInvoice,
    [createInvoicePaymentLink.key]: createInvoicePaymentLink
  },
  searches: {
    [findPaymentLink.key]: findPaymentLink
  },
  triggers: {
    [newPaymentLink.key]: newPaymentLink,
    [newWebhookRequest.key]: newWebhookRequest
  }
};
