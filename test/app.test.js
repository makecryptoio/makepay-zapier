const nock = require('nock');
const zapier = require('zapier-platform-core');

const App = require('../index');

const appTester = zapier.createAppTester(App);

const authData = {
  keyId: 'mk_test',
  keySecret: 'mksec_test',
  baseUrl: 'https://api.example'
};

describe('MakePay Zapier app', () => {
  afterEach(() => {
    nock.cleanAll();
  });

  afterAll(() => {
    nock.restore();
  });

  test('auth test sends partner headers', async () => {
    nock('https://api.example', {
      reqheaders: {
        'x-makecrypto-key-id': 'mk_test',
        'x-makecrypto-key-secret': 'mksec_test'
      }
    })
      .get('/api/partner/v1/makepay/settings')
      .reply(200, { merchant: { id: 'mer_123' } });

    const result = await appTester(App.authentication.test, { authData });

    expect(result.merchant.id).toBe('mer_123');
  });

  test('create payment link posts Zapier input as MakePay payload', async () => {
    let requestBody;
    nock('https://api.example')
      .post('/api/partner/v1/makepay/payment-links', (body) => {
        requestBody = body;
        return true;
      })
      .reply(201, {
        paymentLink: {
          uid: 'pay_123',
          publicUrl: 'https://makepay.io/payment/pay_123'
        }
      });

    const result = await appTester(
      App.creates.create_payment_link.operation.perform,
      {
        authData,
        inputData: {
          title: 'Order #1042',
          amount: '129.99',
          currency: 'USDT',
          customerEmail: 'buyer@example.com',
          sendPaymentRequestEmail: true
        }
      }
    );

    expect(requestBody.payload.title).toBe('Order #1042');
    expect(requestBody.payload.amount).toBe('129.99');
    expect(requestBody.sendPaymentRequestEmail).toBe(true);
    expect(result.paymentLink.uid).toBe('pay_123');
  });

  test('find payment link fetches by uid', async () => {
    nock('https://api.example')
      .get('/api/partner/v1/makepay/payment-links/pay_123')
      .reply(200, { paymentLink: { uid: 'pay_123', status: 'paid' } });

    const result = await appTester(App.searches.find_payment_link.operation.perform, {
      authData,
      inputData: { uid: 'pay_123' }
    });

    expect(result).toHaveLength(1);
    expect(result[0].paymentLink.status).toBe('paid');
  });

  test('new payment link trigger unwraps paymentLinks arrays', async () => {
    nock('https://api.example')
      .get('/api/partner/v1/makepay/payment-links')
      .query({ limit: 25, status: 'paid' })
      .reply(200, {
        paymentLinks: [{ uid: 'pay_123', status: 'paid' }]
      });

    const result = await appTester(App.triggers.new_payment_link.operation.perform, {
      authData,
      inputData: { status: 'paid' }
    });

    expect(result).toEqual([{ id: 'pay_123', uid: 'pay_123', status: 'paid' }]);
  });
});
