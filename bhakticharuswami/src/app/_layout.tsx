import { AudioProvider } from '@/context/AudioPlayerContext';
import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <AudioProvider>
      <Stack>
        <Stack.Screen
          name="(drawer)"
          options={{
            headerShown: false,
          }}
        />

        <Stack.Screen
          name="player"
          options={{
            headerShown: false,
          }}
        />

        <Stack.Screen
          name="englishAlbumCategoriesRoute"
          options={{
            headerShown: false,
          }}
        />
      </Stack>
    </AudioProvider>
  );
}