import { createSdk } from '@descope/node-sdk';

let _sdk;

function getSdk() {
  if (!_sdk) {
    _sdk = createSdk({ projectId: process.env.NEXT_PUBLIC_DESCOPE_PROJECT_ID });
  }
  return _sdk;
}

// Verify Descope session token server-side, returns user claims
export async function verifySession(sessionToken) {
  const sdk = getSdk();
  const authInfo = await sdk.validateSession(sessionToken);
  return authInfo; // { token: { sub, email, name, ... } }
}
