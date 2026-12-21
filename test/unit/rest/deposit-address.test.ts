import { SpotClient, SpotDepositAddress } from '../../../src/index';

describe('SpotClient.getDepositAddress', () => {
  const address: SpotDepositAddress = {
    userId: 1,
    currency: 'usdt',
    address: 'test-address',
    addressTag: '',
    chain: 'usdterc20',
  };

  const customSignMessageFn = jest.fn(async (_message: string) => 'signed');
  const customFetchFn = jest.fn(async (_url: string) =>
    Response.json({ code: 200, data: [address] }),
  );
  const client = new SpotClient({
    apiKey: 'test-key',
    apiSecret: 'test-secret',
    customSignMessageFn,
    customFetchFn,
  });

  it('includes the chain in the signed query and preserves deposit history', async () => {
    const latest: SpotDepositAddress = {
      ...address,
      address: 'another-address',
      'last-deposit-id': 7995,
      'last-deposit-time': 1790670592962,
    };
    customFetchFn.mockResolvedValueOnce(
      Response.json({ code: 200, data: [latest, address] }),
    );

    const { data } = await client.getDepositAddress({
      currency: 'usdt',
      chain: 'usdterc20',
    });

    const url = new URL(customFetchFn.mock.calls[0][0]);
    expect(url.pathname).toBe('/v2/account/deposit/address');
    expect(url.searchParams.get('chain')).toBe('usdterc20');
    expect(url.searchParams.get('currency')).toBe('usdt');
    expect(url.searchParams.get('Signature')).toBe('signed');
    url.searchParams.delete('Signature');
    expect(customSignMessageFn.mock.calls[0][0]).toBe(
      ['GET', url.host, url.pathname, url.searchParams.toString()].join('\n'),
    );
    expect(data).toEqual([latest, address]);
  });

  it('omits the chain filter and accepts addresses without history', async () => {
    const { data } = await client.getDepositAddress({ currency: 'usdt' });

    const url = new URL(customFetchFn.mock.calls[0][0]);
    expect(url.searchParams.has('chain')).toBe(false);
    expect(customSignMessageFn.mock.calls[0][0]).not.toContain('chain=');
    expect(data[0]['last-deposit-id']).toBeUndefined();
    expect(data[0]['last-deposit-time']).toBeUndefined();
  });
});
