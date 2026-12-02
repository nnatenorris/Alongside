import { Platform } from 'react-native';
import { PRODUCTION_API_URL } from './buildConfig';

// Dev: Android emulator reaches the host machine via 10.0.2.2; the iOS
// simulator can use localhost. Release builds (TestFlight / App Store / APK)
// always talk to the deployed API.
const DEV_API_URL = Platform.select({
  android: 'http://10.0.2.2:4000',
  default: 'http://localhost:4000',
});

export const API_BASE_URL: string =
  !__DEV__ && PRODUCTION_API_URL
    ? PRODUCTION_API_URL.replace(/\/+$/, '')
    : DEV_API_URL;

// Pulls a share token out of anything that looks like a share link:
// alongside://s/AB12xy, https://<api>/s/AB12xy, or a bare token.
export function tokenFromLink(link: string): string | null {
  const match = link.trim().match(/(?:\/s\/)?([A-Za-z0-9_-]{4,64})\/?$/);
  return match ? match[1] : null;
}
