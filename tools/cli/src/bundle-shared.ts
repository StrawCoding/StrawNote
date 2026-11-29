import type { Configuration as RspackDevServerConfiguration } from '@rspack/dev-server';

export const RSPACK_SUPPORTED_PACKAGES = [
  '@affine/admin',
  '@affine/web',
  '@affine/mobile',
  '@affine/ios',
  '@affine/android',
  '@affine/electron-renderer',
  '@affine/server',
  '@affine/reader',
] as const;

const rspackSupportedPackageSet = new Set<string>(RSPACK_SUPPORTED_PACKAGES);

export function isRspackSupportedPackageName(name: string) {
  return rspackSupportedPackageSet.has(name);
}

export function assertRspackSupportedPackageName(name: string) {
  if (isRspackSupportedPackageName(name)) {
    return;
  }

  throw new Error(
    `Rspack bundling currently supports: ${Array.from(RSPACK_SUPPORTED_PACKAGES).join(', ')}. Unsupported package: ${name}.`
  );
}

// Host :8080 is occupied by 1Panel SFTPGo on wastebase; default to 18080.
// Override with AFFINE_DEV_PORT when needed.
// Keep local E2E API traffic isolated from the self-hosted server on :3010.
const devApiTarget =
  process.env.AFFINE_DEV_API_TARGET?.trim() || 'http://localhost:3010';

export const DEFAULT_DEV_SERVER_CONFIG: RspackDevServerConfiguration = {
  host: '0.0.0.0',
  port: Number(process.env.AFFINE_DEV_PORT || 18080),
  allowedHosts: 'all',
  hot: false,
  liveReload: true,
  compress: !process.env.CI,
  setupExitSignals: true,
  client: {
    overlay: process.env.DISABLE_DEV_OVERLAY === 'true' ? false : undefined,
    logging: process.env.CI ? 'none' : 'error',
    // see: https://webpack.js.org/configuration/dev-server/#websocketurl
    // must be an explicit ws/wss URL because custom protocols (e.g. assets://)
    // cannot be used to construct WebSocket endpoints in Electron
    webSocketURL: `ws://0.0.0.0:${process.env.AFFINE_DEV_PORT || 18080}/ws`,
  },
  historyApiFallback: {
    rewrites: [
      {
        from: /.*/,
        to: () => {
          return process.env.SELF_HOSTED === 'true'
            ? '/selfhost.html'
            : '/index.html';
        },
      },
    ],
  },
  proxy: [
    // yarn:dev serves the UI on :18080 and proxies API/WS to self-host :3010.
    // Browsers still send Origin: http://<lan-ip>:18080; Nest CORS only allows
    // externalUrl, so strip Origin — the browser already treats this as
    // same-origin through the dev server.
    {
      context: '/api',
      target: devApiTarget,
      on: {
        proxyReq: proxyReq => {
          proxyReq.removeHeader('origin');
        },
      },
    },
    {
      context: '/socket.io',
      target: devApiTarget,
      ws: true,
      on: {
        proxyReq: proxyReq => {
          proxyReq.removeHeader('origin');
        },
        proxyReqWs: proxyReq => {
          proxyReq.removeHeader('origin');
        },
      },
    },
    {
      context: '/graphql',
      target: devApiTarget,
      on: {
        proxyReq: proxyReq => {
          proxyReq.removeHeader('origin');
        },
      },
    },
  ],
};
