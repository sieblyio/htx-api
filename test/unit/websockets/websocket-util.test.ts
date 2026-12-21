import { gzipSync } from 'node:zlib';

import { WebsocketClient } from '../../../src/WebsocketClient';
import {
  binaryDataToUint8Array,
  decompressMessageEvent,
  getPromiseRefForWSAPIRequest,
  getPromiseRefPrefixForWSAPIRequest,
  getWsUrl,
  isBinaryLike,
  isDerivativesWsKey,
  isGzipWsKey,
  isPrivateWsKey,
  WS_KEY_MAP,
  WsKey,
} from '../../../src/lib/websocket/websocket-util';
import { WebSocketLike } from '../../../src/types/websockets/ws-portable';

class TestClient extends WebsocketClient {
  public url(wsKey: WsKey) {
    return this.getWsUrl(wsKey);
  }
}

describe('websocket-util', () => {
  it.each([
    [{}, 'api-aws.huobi.pro'],
    [{ wsEnvironment: 'standard' }, 'api.huobi.pro'],
    [{ restOptions: { baseUrlKey: 'futures' } }, 'api.huobi.pro'],
  ] as const)(
    'routes Spot and Futures on a shared client with %j',
    async (options, spotHost) => {
      const client = new TestClient(options);
      await expect(client.url(WS_KEY_MAP.spotPublic)).resolves.toBe(
        `wss://${spotHost}/ws`,
      );
      await expect(client.url(WS_KEY_MAP.linearSwapPublic)).resolves.toBe(
        'wss://api.hbdm.com/linear-swap-ws',
      );
      await expect(client.url(WS_KEY_MAP.coinDeliveryTrade)).resolves.toBe(
        'wss://api.hbdm.com/trade',
      );
    },
  );

  describe('derivativesPrivateV5', () => {
    it('uses the V5 private derivatives endpoint and connection traits', () => {
      const wsKey = WS_KEY_MAP.derivativesPrivateV5;

      expect(getWsUrl(wsKey, 'standard')).toBe(
        'wss://api.hbdm.com/ws/v5/notification',
      );
      expect(getWsUrl(wsKey, 'aws')).toBe(
        'wss://api.hbdm.com/ws/v5/notification',
      );
      expect(isDerivativesWsKey(wsKey)).toBe(true);
      expect(isPrivateWsKey(wsKey)).toBe(true);
      expect(isGzipWsKey(wsKey)).toBe(true);
    });
  });

  describe('getPromiseRefForWSAPIRequest()', () => {
    it('should correlate WS API requests by cid instead of operation', () => {
      const request = {
        cid: 'abc-123',
        ch: 'create-order',
        params: {
          symbol: 'btcusdt',
        },
      };

      expect(getPromiseRefForWSAPIRequest(WS_KEY_MAP.spotTrade, request)).toBe(
        `${getPromiseRefPrefixForWSAPIRequest(WS_KEY_MAP.spotTrade)}abc-123`,
      );
    });
  });

  describe('portable binary messages', () => {
    it('normalises ArrayBuffer views without requiring Node Buffer types', () => {
      const source = new Uint8Array([1, 2, 3]);

      expect(isBinaryLike(source)).toBe(true);
      expect([...binaryDataToUint8Array(source)]).toEqual([1, 2, 3]);
    });

    it('decompresses gzip ArrayBuffer payloads', async () => {
      const payload = JSON.stringify({ ch: 'market.btcusdt.ticker', tick: 1 });
      const compressed = Uint8Array.from(gzipSync(payload));

      await expect(
        decompressMessageEvent({
          data: compressed.buffer,
          target: {} as WebSocketLike,
          type: 'message',
        }),
      ).resolves.toMatchObject({ data: payload, type: 'message' });
    });

    it('reports missing DecompressionStream support clearly', async () => {
      const descriptor = Object.getOwnPropertyDescriptor(
        globalThis,
        'DecompressionStream',
      );
      Object.defineProperty(globalThis, 'DecompressionStream', {
        configurable: true,
        value: undefined,
      });

      try {
        await expect(
          decompressMessageEvent({
            data: new Uint8Array([0x1f, 0x8b]),
            target: {} as WebSocketLike,
            type: 'message',
          }),
        ).rejects.toThrow('require DecompressionStream support');
      } finally {
        if (descriptor) {
          Object.defineProperty(globalThis, 'DecompressionStream', descriptor);
        } else {
          Reflect.deleteProperty(globalThis, 'DecompressionStream');
        }
      }
    });
  });
});
