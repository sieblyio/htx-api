# Node.js & JavaScript SDK for HTX (formerly Huobi) REST APIs & WebSockets

[![Build & Test](https://github.com/sieblyio/htx-api/actions/workflows/e2etest.yml/badge.svg?branch=main)](https://github.com/sieblyio/htx-api/actions/workflows/e2etest.yml)
[![npm version](https://img.shields.io/npm/v/%40siebly%2Fhtx-api)][1]
[![npm size](https://img.shields.io/bundlephobia/min/%40siebly%2Fhtx-api/latest)][1]
[![npm downloads](https://img.shields.io/npm/dt/%40siebly%2Fhtx-api)][1]
[![last commit](https://img.shields.io/github/last-commit/sieblyio/htx-api)][1]
[![Telegram](https://img.shields.io/badge/chat-on%20telegram-blue.svg)](https://t.me/nodetraders)
[![HTX Tutorial](https://img.shields.io/badge/HTX%20Tutorial-siebly.io-blue)](https://siebly.io/sdk/htx/javascript/tutorial)

<p align="center">
  <a href="https://www.npmjs.com/package/@siebly/htx-api">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://github.com/sieblyio/htx-api/blob/main/docs/images/logoDarkMode2.svg?raw=true#gh-dark-mode-only">
      <img alt="SDK Logo" src="https://github.com/sieblyio/htx-api/blob/main/docs/images/logoBrightMode2.svg?raw=true#gh-light-mode-only">
    </picture>
  </a>
</p>

[1]: https://www.npmjs.com/package/@siebly/htx-api

Complete & robust JavaScript & Node.js SDK for the HTX (formerly Huobi) REST APIs and WebSockets.

Take a look at our dedicated [HTX API quickstart guides for major frameworks and JavaScript runtimes](#frameworks--quickstart-guides).

- Professional, robust & complete HTX SDK for all JavaScript runtimes.
- Complete integration with HTX REST APIs and WebSockets.
  - Dedicated REST clients for Spot and Derivatives (linear swap, coin swap, delivery futures)
  - Unified WebSocket client for all markets
- Complete TypeScript support (with type declarations for most API requests & responses).
  - Strongly typed requests and responses.
  - Automated end-to-end tests ensuring reliability.
- Actively maintained with a modern, promise-driven interface.
- Robust WebSocket integration with configurable connection heartbeats & automatic reconnect then resubscribe workflows.
  - Event driven messaging.
  - Smart WebSocket persistence with automatic reconnection handling.
  - Emit `reconnected` event when dropped connection is restored.
  - Support for both public and private WebSocket streams.
- Portable HMAC signing support for trusted server-side runtimes.
- Automatically supports both ESM and CJS projects.
- Heavy automated end-to-end testing with real API calls.
- Proxy support via axios integration.
- Active community support & collaboration in telegram: [Node.js Algo Traders](https://t.me/nodetraders).
- Looking to get started as soon as possible? Review our [HTX JavaScript QuickStart Guide](https://siebly.io/sdk/htx/javascript) on our website.
- Looking to learn about all product groups & features? Review our [HTX JavaScript Tutorial](https://siebly.io/sdk/htx/javascript/tutorial) on our website.

## Table of Contents

- [Installation](#installation)
  - [Frameworks & Quickstart Guides](#frameworks--quickstart-guides)
- [Why not raw ws?](#why-not-raw-ws)
- [Examples](#examples)
- [Issues & Discussion](#issues--discussion)
- [Related Projects](#related-projects)
- [Documentation](#documentation)
- [Structure](#structure)
- [Usage](#usage)
  - [REST API Clients](#rest-api)
    - [Spot Trading](#spot-trading)
    - [Derivatives (Futures) Trading](#derivatives-futures-trading)
  - [WebSockets](#websockets)
    - [Public WebSocket Streams](#public-websocket-streams)
    - [Private WebSocket Streams](#private-websocket-streams)
    - [WebSocket API (WebsocketAPIClient)](#websocket-api-websocketapiclient)
- [Customise Logging](#customise-logging)
- [Edge runtimes / native fetch (optional)](#edge-runtimes--native-fetch-optional)
- [Browser/Frontend Usage](#browserfrontend-usage)
  - [Vite and React](#vite-and-react)
  - [Next.js and server-side requests](#nextjs-and-server-side-requests)
  - [React Native and Expo](#react-native-and-expo)
  - [Standalone Webpack bundle](#standalone-webpack-bundle)
- [LLMs & AI](#use-with-llms--ai)
- [Used By](#used-by)
- [Contributions & Thanks](#contributions--thanks)

## Installation

```bash
npm install --save @siebly/htx-api
```

Install **`@siebly/htx-api`**. That is the package name for this SDK. The unscoped npm package `htx-api` is a different package (a stale 0.0.9 pre-release).

Node.js usage requires Node 22.13.0 or newer. Browser applications should follow the public-data and credential-safety guidance below.

### Frameworks & Quickstart Guides

Our complete HTX SDK supports all the major JavaScript runtimes. For maximum convenience, we've included guides to quickly get you started with the most popular runtimes. If you're not sure how to use this SDK with a runtime or framework not listed here, feel free to [open an issue on GitHub](https://github.com/sieblyio/htx-api/issues).

| Runtime                    | Details                                                                                                                                                                                                                                                                                                                                                                                      |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Backend (trading bots)     | Using [Node.js and JavaScript](https://sieblyio.github.io/docs/htx/environments/node.html), [Node.js and TypeScript](https://sieblyio.github.io/docs/htx/environments/typescript.html), [Bun](https://sieblyio.github.io/docs/htx/environments/bun.html), or [Deno](https://sieblyio.github.io/docs/htx/environments/deno.html). This is the recommendation for algorithmic trading systems. |
| Frontend / Web Development | Using [React with Vite](https://sieblyio.github.io/docs/htx/environments/react.html) or [Vite with plain JavaScript](https://sieblyio.github.io/docs/htx/environments/vite.html). Display REST and WebSocket prices in the browser.                                                                                                                                                          |
| Next.js App Router         | Using the [Next.js App Router](https://sieblyio.github.io/docs/htx/environments/next.html) to serve the price from a Route Handler running on Node.js.                                                                                                                                                                                                                                       |
| Mobile (iOS & Android)     | Using [React Native with Expo for iOS and Android](https://sieblyio.github.io/docs/htx/environments/expo.html). The example guides you to display the current btcusdt price from HTX and stream updates over WebSockets.                                                                                                                                                                     |
| Cloudflare Workers         | [Cloudflare Workers](https://sieblyio.github.io/docs/htx/environments/cloudflare-workers.html). Return a public price from a Worker, with a separate example for authenticated orders.                                                                                                                                                                                                       |

Refer to [runtime setup](https://sieblyio.github.io/docs/htx/compatibility.html) for installation commands, project configuration, and public price examples.

## Why not raw ws?

A raw `ws` socket still has to gzip-decode HTX frames, answer ping/pong, sign private auth, reconnect, and resubscribe. `WebsocketClient` does that and emits typed events.

```javascript
import { WebsocketClient, WS_KEY_MAP } from '@siebly/htx-api';
const ws = new WebsocketClient();
ws.subscribe('market.btcusdt.ticker', WS_KEY_MAP.spotPublic);
```

## Examples

Refer to the [examples](./examples) folder for implementation demos, including:

- **Spot WebSocket Examples**: public and private market/account streams
- **Derivatives WebSocket Examples**: linear swap, coin swap, delivery futures, and index streams

## Issues & Discussion

- Issues? Check the [issues tab](https://github.com/sieblyio/htx-api/issues).
- Discuss & collaborate with other node devs? Join our [Node.js Algo Traders](https://t.me/nodetraders) engineering community on telegram.
- Follow our announcement channel for real-time updates on [X/Twitter](https://x.com/sieblyio)

<!-- template_related_projects -->

## Related Projects

Check out our JavaScript/TypeScript/Node.js SDKs & Projects:

- Visit our website: [Siebly JavaScript SDKs for Crypto Exchange APIs](https://siebly.io/)
- Visit our rich technical documentation: [Documentation for Siebly JavaScript SDKs](https://sieblyio.github.io/docs)
- Try our REST API & WebSocket SDKs published on npmjs & open-sourced on GitHub:
  - [Bybit JavaScript SDK: bybit-api](https://www.npmjs.com/package/bybit-api)
  - [Hyperliquid JavaScript SDK: @siebly/hyperliquid-api](https://www.npmjs.com/package/@siebly/hyperliquid-api)
  - [Kraken JavaScript SDK: @siebly/kraken-api](https://www.npmjs.com/package/@siebly/kraken-api)
  - [OKX JavaScript SDK: okx-api](https://www.npmjs.com/package/okx-api)
  - [Binance JavaScript SDK: binance](https://www.npmjs.com/package/binance)
  - [Gate (gate.com) JavaScript SDK: gateio-api](https://www.npmjs.com/package/gateio-api)
  - [Bitget JavaScript SDK: bitget-api](https://www.npmjs.com/package/bitget-api)
  - [Kucoin JavaScript SDK: kucoin-api](https://www.npmjs.com/package/kucoin-api)
  - [Coinbase JavaScript SDK: coinbase-api](https://www.npmjs.com/package/coinbase-api)
  - [HTX JavaScript SDK: @siebly/htx-api](https://www.npmjs.com/package/@siebly/htx-api)
- Try my misc utilities:
  - [OrderBooks Node.js: orderbooks](https://www.npmjs.com/package/orderbooks)
  - [Crypto Exchange Account State Cache: accountstate](https://www.npmjs.com/package/accountstate)
- Check out my examples:
  - [awesome-crypto-examples Node.js](https://github.com/sieblyio/awesome-crypto-examples)
  <!-- template_related_projects_end -->

## Documentation

The [HTX SDK documentation](https://sieblyio.github.io/docs/htx/) covers installation, client setup, public market data, authenticated trading, and WebSocket subscriptions.

Most methods accept JS objects. These can be populated using parameters specified by HTX's API documentation, or check the type definition in each class within this repository.

### API Documentation Links

- [HTX exchange API reference](https://www.htx.com/en-us/opend/newApiPages/)
  - [Spot Trading API](https://www.htx.com/en-us/opend/newApiPages/)
  - [Derivatives Trading API](https://www.htx.com/en-us/opend/newApiPages/)
- [REST Endpoint Function List](./docs/endpointFunctionList.md)

## Structure

This project uses typescript. Resources are stored in 2 key structures:

- [src](./src) - the whole connector written in typescript
- [examples](./examples) - some implementation examples & demonstrations. Contributions are welcome!

---

# Usage

Create API credentials on HTX's website:

- [HTX API Key Management](https://www.htx.com/apikey/)

## REST API

The SDK provides dedicated REST clients for different trading products:

- **SpotClient** - for spot trading, margin, earn, sub-accounts, and account operations
- **FuturesClient** - for linear swap, coin swap, delivery futures, and copy trading operations

REST and WebSocket clients default to `api-aws.huobi.pro` for Spot and `api.hbdm.com` for Futures. A shared WebSocket client uses both defaults automatically.

[HTX may disable `api.hbdm.vn`](https://www.htx.com/en-us/support/85051737307873) any time after December 30, 2026 at 02:00 UTC. Starting with 1.2.0, the SDK routes Futures to `api.hbdm.com` even with `baseUrlKey: 'futuresAWS'` or `wsEnvironment: 'aws'`. Remove or update any `baseUrl` or `wsUrl` overrides that still point to the old host.

### Spot Trading

To use HTX's Spot APIs, import (or require) the `SpotClient`:

```javascript
import { SpotClient } from '@siebly/htx-api';
// or if you prefer require:
// const { SpotClient } = require('@siebly/htx-api');

// For public endpoints, API credentials are optional
const publicClient = new SpotClient();

// For private endpoints, provide API credentials
const client = new SpotClient({
  apiKey: 'your-api-key',
  apiSecret: 'your-api-secret',
});

// Public API Examples

// Get ticker information
const ticker = await publicClient.getTicker({
  symbol: 'btcusdt',
});
console.log('Ticker: ', ticker);

// Get order book
const orderBook = await publicClient.getMarketDepth({
  symbol: 'btcusdt',
  depth: 10,
});
console.log('Order Book: ', orderBook);

// Private API Examples (requires authentication)

// Get accounts and balances
client
  .getAccounts()
  .then(async (accounts) => {
    console.log('Accounts: ', accounts);

    const accountId = accounts.data?.[0]?.id;
    if (accountId) {
      const balance = await client.getAccountBalance({ accountId });
      console.log('Account Balance: ', balance);
    }
  })
  .catch((err) => {
    console.error('Error: ', err);
  });

// Submit a limit order
client
  .submitOrder({
    'account-id': 'your-account-id', // Retrievable via getAccounts() as shown above
    symbol: 'btcusdt',
    type: 'buy-limit',
    amount: '0.0001',
    price: '10000',
    'client-order-id': client.generateNewOrderID(),
  })
  .then((result) => {
    console.log('Limit Order Result: ', result);
  })
  .catch((err) => {
    console.error('Error: ', err);
  });

// Submit batch of orders (max 10 per batch)
client
  .submitBatchOrders([
    {
      'account-id': 'your-account-id', // Retrievable via getAccounts() as shown above
      symbol: 'btcusdt',
      type: 'buy-limit',
      amount: '0.0001',
      price: '10000.00',
      'client-order-id': client.generateNewOrderID(),
    },
    {
      'account-id': 'your-account-id',
      symbol: 'btcusdt',
      type: 'sell-limit',
      amount: '0.0001',
      price: '13000.00',
      'client-order-id': client.generateNewOrderID(),
    },
  ])
  .then((result) => {
    console.log('Batch Order Result: ', JSON.stringify(result, null, 2));
  })
  .catch((err) => {
    console.error('Error: ', err);
  });
```

See [SpotClient](./src/SpotClient.ts) for further information.

### Derivatives (Futures) Trading

Use the `FuturesClient` for futures and swap trading operations:

```javascript
import { FuturesClient } from '@siebly/htx-api';
// or if you prefer require:
// const { FuturesClient } = require('@siebly/htx-api');

// For public endpoints, API credentials are optional
const publicClient = new FuturesClient();

// For private endpoints, provide API credentials
const client = new FuturesClient({
  apiKey: 'your-api-key',
  apiSecret: 'your-api-secret',
});

// Public API Examples

// Get order book for a specific contract
const orderBook = await publicClient.getLinearSwapMarketDepth({
  contract_code: 'BTC-USDT',
  type: 'step0',
});
console.log('Futures Order Book: ', orderBook);

// Get ticker information
const ticker = await publicClient.getLinearSwapTicker({
  contract_code: 'BTC-USDT',
});
console.log('Futures Ticker: ', ticker);

// Private USDT-M Futures calls use V5.
const balance = await client.getMultiAssetAccountBalance();
console.log('Futures account balance', balance.data);

// Enabling this submits a real cross-margin limit order.
const enableLiveOrders = false;
if (enableLiveOrders) {
  const mode = await client.getMultiAssetPositionMode();
  const order = await client.submitMultiAssetOrder({
    contract_code: 'BTC-USDT',
    margin_mode: 'cross',
    position_side: mode.data.position_mode === 'dual_side' ? 'long' : 'both',
    side: 'buy',
    type: 'limit',
    time_in_force: 'gtc',
    price: '10000',
    volume: '1',
  });
  console.log('Futures order ID', order.data.order_id);
}
```

[HTX requires V5 for private USDT-M calls on upgraded accounts](https://www.htx.com/en-us/support/65042754281336/), including both single-asset and multi-asset collateral modes. If a legacy call returns error 6023, check HTX's migration table for a V5 replacement. The SDK uses `MultiAsset` in V5 method names. Public market data calls are unchanged.

See [FuturesClient](./src/FuturesClient.ts) for further information.

## WebSockets

HTX supports two types of WebSocket connections:

1. **WebSocket Subscriptions** - Real-time market data and account updates via the `WebsocketClient`
2. **WebSocket API** - REST-like request/response trading via `WebsocketAPIClient` or `sendWSAPIRequest()`

### WebSocket Subscriptions (WebsocketClient)

The unified `WebsocketClient` handles all HTX WebSocket streams with automatic connection management and reconnection.

Key WebSocket features:

- Event driven messaging
- Smart WebSocket persistence with automatic reconnection
- Heartbeat mechanisms to detect disconnections. Futures public sockets (`linearSwapPublic`) allow 200 concurrent connections per IP per backend instance, with no minute-level connect-rate limit. Going over that cap returns error 4000. A connection with no ping for 25 seconds is closed without notice. The SDK default `pingInterval` is 10 seconds.
- Automatic resubscription after reconnection
- Support for Spot and Derivatives markets (linear swap, coin swap, delivery)
- Support for both public and private WebSocket streams

Each connection is tracked using a `WsKey` (see [WS_KEY_MAP](./src/lib/websocket/websocket-util.ts)). Pass the appropriate `WsKey` when subscribing so the client routes your request to the correct endpoint.

### Public WebSocket Streams

For public market data, API credentials are not required:

```javascript
import { WebsocketClient, WS_KEY_MAP } from '@siebly/htx-api';
// or if you prefer require:
// const { WebsocketClient, WS_KEY_MAP } = require('@siebly/htx-api');

// Create WebSocket client for public streams
const wsClient = new WebsocketClient();

// Set up event handlers
wsClient.on('open', (data) => {
  console.log('WebSocket connected: ', data?.wsKey);
});

wsClient.on('message', (data) => {
  console.log('Data received: ', JSON.stringify(data, null, 2));
});

wsClient.on('reconnected', (data) => {
  console.log('WebSocket reconnected: ', data);
});

wsClient.on('exception', (data) => {
  console.error('WebSocket error: ', data);
});

// Spot - Subscribe to public data streams
wsClient.subscribe(
  [
    'market.btcusdt.kline.1min',
    'market.btcusdt.ticker',
    'market.btcusdt.depth.step0',
    'market.btcusdt.trade.detail',
  ],
  WS_KEY_MAP.spotPublic,
);

// Spot feed - high-frequency topics such as BBO and MBP
wsClient.subscribe(
  ['market.btcusdt.mbp.5', 'market.btcusdt.trade.detail'],
  WS_KEY_MAP.spotFeed,
);

// Linear swap (USDT-margined) public streams
wsClient.subscribe(
  [
    'market.BTC-USDT.kline.1min',
    'market.BTC-USDT.detail',
    'market.BTC-USDT.trade.detail',
    'market.BTC-USDT.bbo',
  ],
  WS_KEY_MAP.linearSwapPublic,
);

// Futures public WS (linearSwapPublic): 200 connections per IP per backend
// instance, no per-minute connect cap. Over the cap returns error 4000.
// A socket with no ping for 25s is closed with no notice. The SDK pings
// on pingInterval (default 10s) and answers server pings.

// Derivatives index/mark price streams
wsClient.subscribe(
  ['market.BTC-USDT.index.1min', 'market.BTC-USDT.mark_price.1min'],
  WS_KEY_MAP.derivativesIndex,
);
```

### Private WebSocket Streams

For private account data streams, API credentials are required:

```javascript
import { WebsocketClient, WS_KEY_MAP } from '@siebly/htx-api';

// Create WebSocket client with API credentials for private streams
const wsClient = new WebsocketClient({
  apiKey: 'your-api-key',
  apiSecret: 'your-api-secret',
});

// Set up event handlers
wsClient.on('open', (data) => {
  console.log('Private WebSocket connected: ', data?.wsKey);
});

wsClient.on('message', (data) => {
  console.log('Private data received: ', JSON.stringify(data, null, 2));
});

wsClient.on('authenticated', (data) => {
  console.log('WebSocket authenticated: ', data);
});

wsClient.on('response', (data) => {
  console.log('WebSocket response: ', data);
});

wsClient.on('exception', (data) => {
  console.error('WebSocket error: ', data);
});

// Spot - Subscribe to private data streams
// Note: SDK automatically handles authentication before subscribing
wsClient.subscribe(
  ['accounts.update#1', 'orders#btcusdt', 'trade.clearing#btcusdt#0'],
  WS_KEY_MAP.spotPrivateV2,
);

// V5 USDT-M account updates and BTC-USDT order and position updates
wsClient.subscribe(
  [
    'account',
    { topic: 'trade', payload: { contract_code: 'BTC-USDT' } },
    { topic: 'positions', payload: { contract_code: 'BTC-USDT' } },
  ],
  WS_KEY_MAP.derivativesPrivateV5,
);
```

For more comprehensive examples, including custom logging and error handling, check the [examples](./examples/Spot/WebSockets) and [examples](./examples/Derivatives/WebSockets) folders.

### WebSocket API (WebsocketAPIClient)

Use `WebsocketAPIClient` for typed REST-like trading methods over a persisted WebSocket connection, or call `WebsocketClient.sendWSAPIRequest()` directly for lower-level control.

Trade connections connect and authenticate lazily on the first request. Optional pre-connect: `client.getWSClient().connectWSAPI(WS_KEY_MAP.spotTrade)`.

Trade keys: `spotTrade`, `linearSwapTrade`, `coinDeliveryTrade`, `coinSwapTrade`.

```javascript
import { WebsocketAPIClient, WS_KEY_MAP } from '@siebly/htx-api';

const client = new WebsocketAPIClient({
  apiKey: 'your-api-key',
  apiSecret: 'your-api-secret',
});

// Spot
const order = await client.submitSpotOrder({
  'account-id': 123456,
  symbol: 'btcusdt',
  type: 'buy-limit',
  amount: '0.001',
  price: '20000',
  source: 'spot-api',
});

// Derivatives
const linearOrder = await client.placeLinearSwapOrder({
  contract_code: 'BTC-USDT',
  margin_mode: 'cross',
  position_side: 'long',
  side: 'buy',
  type: 'limit',
  time_in_force: 'gtc',
  price: '20000',
  volume: '1',
  reduce_only: 0,
});
```

See [WebsocketAPIClient](./src/WebsocketAPIClient.ts) for all typed methods. Examples: [Spot](./examples/Spot/WebSockets/wsAPI.ts), [Derivatives](./examples/Derivatives/WebSockets/wsAPI.ts), [raw spot](./examples/Spot/WebSockets/wsAPI.RAW.ts), [raw derivatives](./examples/Derivatives/WebSockets/wsAPI.RAW.ts).

---

## Customise Logging

Pass a custom logger which supports the log methods `trace`, `info` and `error`, or override methods from the default logger as desired.

```javascript
import { WebsocketClient, DefaultLogger } from '@siebly/htx-api';

// E.g. customise logging for only the trace level:
const customLogger = {
  ...DefaultLogger,
  trace: (...params) => {
    // console.log('trace', ...params);
  },
  info: (...params) => {
    console.log('info', ...params);
  },
  error: (...params) => {
    console.error('error', ...params);
  },
};

const ws = new WebsocketClient(
  {
    apiKey: 'apiKeyHere',
    apiSecret: 'apiSecretHere',
  },
  customLogger,
);
```

In rare situations, you may want to see the raw HTTP requests being built as well as the API response. These can be enabled by setting the `HTXTRACE` env var to `true`.

## Edge runtimes / native fetch (optional)

Set `customFetchFn` in the REST client options to use native fetch or your own fetch-compatible wrapper. Both `SpotClient` and `FuturesClient` support it. The default transport remains axios.

```typescript
import { SpotClient } from '@siebly/htx-api';

const client = new SpotClient({ customFetchFn: fetch });

// Cloudflare Workers with a service binding / egress fetcher:
const workerClient = new SpotClient({
  customFetchFn: (url, init) => env.MY_FETCHER.fetch(url, init),
});
```

For authenticated requests, add `apiKey` and `apiSecret` from your server-side environment to the same options object. A wrapper can supply its own `signal` or `cache: 'no-store'` setting.

Axios-only request options, adapters, agents, and interceptors are not applied in this mode. The `timeout` in the second constructor argument is supported through `AbortSignal.timeout()` when the runtime provides it. Responses and HTTP/API errors use the same SDK parsing as axios; errors thrown by your fetch function pass through unchanged. Binary and multipart request bodies are unsupported with `customFetchFn`; use the default axios transport for those endpoints.

Runtime transport headers (e.g. User-Agent, Accept-Encoding) can differ between axios and fetch.

The structural `CustomFetch`, `CustomFetchRequestInit`, and `CustomFetchResponse` types are exported from the package. Where a WebSocket client uses REST options, pass `customFetchFn` inside `restOptions`; it does not change the WebSocket transport.

## Browser/Frontend Usage

The npm package includes ES module and CommonJS builds. You do not need a standalone Webpack bundle to use it in a frontend project. Choose the setup for your application below.

### Vite and React

Use the [Vite guide](https://sieblyio.github.io/docs/htx/environments/vite.html) or [React guide](https://sieblyio.github.io/docs/htx/environments/react.html) for a complete public market-data project that imports `@siebly/htx-api` from npm.

Keep the supplied bundler configuration with the example: it provides EventEmitter through the `events` alias and configures dependency optimization for the SDK's browser transport mappings. These browser examples use public HTX market data. Keep API keys and secrets in a secure server-side environment and make authenticated REST calls, private WebSocket subscriptions, and WebSocket API trading calls there.

Browser REST requests also depend on HTX's CORS policy and regional availability. If a request is blocked, call the SDK through your application's server route instead. A development proxy does not solve CORS for a deployed application.

Use a modern browser with native `WebSocket`, `TextEncoder`, `TextDecoder`, and `DecompressionStream` support. Public HTX WebSocket messages require decompression. If your Content Security Policy restricts connections, allow the required HTX `https://` and `wss://` origins in `connect-src`.

### Next.js and server-side requests

The [Next.js guide](https://sieblyio.github.io/docs/htx/environments/next.html) runs the SDK in a Node.js Route Handler and returns the result to the frontend. Use this pattern when requests need credentials or cannot be made directly from the browser.

### React Native and Expo

Follow the [Expo guide](https://sieblyio.github.io/docs/htx/environments/expo.html) for its Metro configuration and HTTP polyfills. Browser bundler configuration is not interchangeable with Metro configuration. HTX compressed WebSocket messages require `DecompressionStream`, which the guide does not polyfill; confirm support in your target runtime or relay market data through your backend. The example uses public HTX market data; keep authenticated operations on your server.

### Standalone Webpack bundle

This repository does not include a standalone Webpack configuration, a `pack` script, or a UMD bundle with a global name. From a checkout, `npm install` followed by `npm run build` produces ES module and CommonJS builds in `dist/mjs` and `dist/cjs`. Use npm imports through your application's bundler for browser usage.

Webpack 5 can consume the package entry with a normal `target: 'web'` application build. The SDK does not require `resolve.fallback` shims for Node.js core modules. Direct `<script>`-tag globals are not supported. Browser configuration, runtime requirements, and HTX API access restrictions still apply.

## Use with LLMs & AI

This SDK includes a bundled `llms.txt` file in the root of the repository. If you're developing with LLMs, use the included `llms.txt` with your LLM - it will significantly improve the LLMs understanding of how to correctly use this SDK.

This file contains AI optimised structure of all the functions in this package, and their parameters for easier use with any learning models or artificial intelligence.

---

## Used By

[![Repository Users Preview Image](https://dependents.info/sieblyio/htx-api/image)](https://github.com/sieblyio/htx-api/network/dependents)

---

<!-- template_contributions -->

### Contributions & Thanks

Have my projects helped you? Share the love, there are many ways you can show your thanks:

- Star & share my projects.
- Are my projects useful? Sponsor me on Github and support my effort to maintain & improve them: https://github.com/sponsors/tiagosiebler
- Have an interesting project? Get in touch & invite me to it.
- Or buy me all the coffee:
  - ETH(ERC20): `0xA3Bda8BecaB4DCdA539Dc16F9C54a592553Be06C` <!-- metamask -->
- Sign up with my referral links:
  - OKX (receive a 20% fee discount!): https://www.okx.com/join/42013004
  - Binance (receive a 20% fee discount!): https://accounts.binance.com/register?ref=OKFFGIJJ
  - HyperLiquid (receive a 4% fee discount!): https://app.hyperliquid.xyz/join/SIEBLY
  - Gate: https://www.gate.io/signup/NODESDKS?ref_type=103
  - Kucoin (receive a 10% fee discount!): https://www.kucoin.com/r/broker/SIEBLYSDK <!--  OR https://www.kucoin.com/r/rf/CXEEUWJ3 -->

<!---
old ones:
  - BTC: `1C6GWZL1XW3jrjpPTS863XtZiXL1aTK7Jk`
  - BTC(SegWit): `bc1ql64wr9z3khp2gy7dqlmqw7cp6h0lcusz0zjtls`
  - ETH(ERC20): `0xe0bbbc805e0e83341fadc210d6202f4022e50992`
  - USDT(TRC20): `TA18VUywcNEM9ahh3TTWF3sFpt9rkLnnQa
  - gate: https://www.gate.io/signup/AVNNU1WK?ref_type=103

-->
<!-- template_contributions_end -->

### Contributions & Pull Requests

Contributions are encouraged, I will review any incoming pull requests. See the issues tab for todo items.

<!-- template_star_history -->

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=sieblyio/bybit-api,sieblyio/okx-api,sieblyio/binance,sieblyio/bitget-api,sieblyio/bitmart-api,sieblyio/gateio-api,sieblyio/kucoin-api,sieblyio/coinbase-api,sieblyio/orderbooks,sieblyio/accountstate,sieblyio/awesome-crypto-examples&type=Date)](https://star-history.com/#sieblyio/bybit-api&sieblyio/okx-api&sieblyio/binance&sieblyio/bitget-api&sieblyio/bitmart-api&sieblyio/gateio-api&sieblyio/kucoin-api&sieblyio/coinbase-api&sieblyio/orderbooks&sieblyio/accountstate&sieblyio/awesome-crypto-examples&Date)

<!-- template_star_history_end -->
