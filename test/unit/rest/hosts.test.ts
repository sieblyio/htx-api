import { createHmac } from 'node:crypto';

import { FuturesClient } from '../../../src/FuturesClient';
import { SpotClient } from '../../../src/SpotClient';

describe('REST hosts', () => {
  const customFetchFn = jest.fn(async (_url: string) =>
    Response.json({ status: 'ok' }),
  );

  it('keeps Spot on AWS and sends public Futures requests to api.hbdm.com', async () => {
    const futures = new FuturesClient({ customFetchFn });
    expect(futures.getClientType()).toBe('futures');

    await new SpotClient({ customFetchFn }).getTimestamp();
    await futures.getTimestamp();

    expect(customFetchFn.mock.calls.map(([url]) => url)).toEqual([
      'https://api-aws.huobi.pro/v1/common/timestamp',
      'https://api.hbdm.com/api/v1/timestamp',
    ]);
  });

  it.each([
    [{}, 'api.hbdm.com'],
    [{ baseUrlKey: 'futuresAWS' }, 'api.hbdm.com'],
    [{ baseUrlKey: 'futuresAlt1' }, 'api.btcgateway.pro'],
    [{ baseUrl: 'https://custom.test' }, 'custom.test'],
  ] as const)(
    'signs for the destination host with %j',
    async (options, host) => {
      const client = new FuturesClient({
        ...options,
        apiKey: 'test-key',
        apiSecret: 'test-secret',
        customTimestampFn: () => 0,
        customFetchFn,
      });

      await client.getMultiAssetAccountBalance();

      const path = '/v5/account/balance';
      const query =
        'AccessKeyId=test-key&SignatureMethod=HmacSHA256&SignatureVersion=2&Timestamp=1970-01-01T00%3A00%3A00';
      const signature = createHmac('sha256', 'test-secret')
        .update(['GET', host, path, query].join('\n'))
        .digest('base64');
      expect(customFetchFn.mock.calls[0][0]).toBe(
        `https://${host}${path}?${query}&Signature=${encodeURIComponent(signature)}`,
      );
    },
  );
});
