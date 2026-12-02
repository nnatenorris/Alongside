/**
 * Alongside
 * @format
 */

import { useEffect, useState } from 'react';
import { Linking, Pressable, StatusBar, StyleSheet, Text } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import HomeScreen from './src/screens/HomeScreen';
import ComposerScreen from './src/screens/ComposerScreen';
import OpenLinkScreen from './src/screens/OpenLinkScreen';
import ConsentScreen from './src/screens/ConsentScreen';
import ReactionCaptureScreen from './src/screens/ReactionCaptureScreen';
import ReplayScreen from './src/screens/ReplayScreen';
import { SentShare } from './src/api/shares';
import { tokenFromLink } from './src/config';

type Screen =
  | { name: 'home' }
  | { name: 'composer' }
  | { name: 'open'; purpose: 'consent' | 'replay' }
  | { name: 'consent'; token: string }
  | { name: 'capture'; shareId: string; videoId: string; startSeconds: number }
  | { name: 'replay'; shareId: string };

// iOS has no system back button, so every screen past Home gets a way out.
function CloseButton({ onPress }: { onPress: () => void }) {
  const insets = useSafeAreaInsets();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Back to home"
      hitSlop={12}
      onPress={onPress}
      style={[styles.close, { top: insets.top + 8 }]}>
      <Text style={styles.closeText}>✕</Text>
    </Pressable>
  );
}

function App() {
  const [screen, setScreen] = useState<Screen>({ name: 'home' });
  const [sentShares, setSentShares] = useState<SentShare[]>([]);

  // Tapping a share link in Messages opens the landing page, which hands
  // off to alongside://s/<token> — route that straight to the consent screen.
  useEffect(() => {
    const open = (url: string | null) => {
      if (!url || !url.startsWith('alongside://')) return;
      const token = tokenFromLink(url);
      if (token) setScreen({ name: 'consent', token });
    };
    Linking.getInitialURL().then(open).catch(() => {});
    const sub = Linking.addEventListener('url', e => open(e.url));
    return () => sub.remove();
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" />
      {screen.name === 'home' && (
        <HomeScreen
          sentShares={sentShares}
          onSend={() => setScreen({ name: 'composer' })}
          onViewReplay={share =>
            setScreen({ name: 'replay', shareId: share.shareId })
          }
          onOpenLink={() => setScreen({ name: 'open', purpose: 'consent' })}
          onLookupReplay={() => setScreen({ name: 'open', purpose: 'replay' })}
        />
      )}
      {screen.name === 'composer' && (
        <ComposerScreen
          onSent={share => {
            setSentShares(prev => [share, ...prev]);
            setScreen({ name: 'home' });
          }}
        />
      )}
      {screen.name === 'open' && (
        <OpenLinkScreen
          onToken={token =>
            screen.purpose === 'replay'
              ? setScreen({ name: 'replay', shareId: token })
              : setScreen({ name: 'consent', token })
          }
        />
      )}
      {screen.name === 'consent' && (
        <ConsentScreen
          token={screen.token}
          onAllow={({ shareId, videoId, startSeconds }) =>
            setScreen({ name: 'capture', shareId, videoId, startSeconds })
          }
        />
      )}
      {screen.name === 'capture' && (
        <ReactionCaptureScreen
          shareId={screen.shareId}
          videoId={screen.videoId}
          startSeconds={screen.startSeconds}
        />
      )}
      {screen.name === 'replay' && (
        <ReplayScreen shareId={screen.shareId} />
      )}
      {screen.name !== 'home' && (
        <CloseButton onPress={() => setScreen({ name: 'home' })} />
      )}
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  close: {
    position: 'absolute',
    left: 16,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#15181ccc',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: { color: '#edeef0', fontSize: 16, fontWeight: '700' },
});

export default App;
