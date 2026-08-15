import PlayerWidget from '@/components/PlayerWidget/playerWidget';
import Feather from '@expo/vector-icons/Feather';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TabLayout() {
  const insets = useSafeAreaInsets();

  return (
    <>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: 'blue',

          tabBarStyle: {
            height: 60 + insets.bottom,
            paddingBottom: 10 + insets.bottom,
            paddingTop: 8,
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Home',
            tabBarIcon: ({ color }) => (
              <FontAwesome
                size={30}
                name="home"
                color={color}
              />
            ),
            headerShown: false,
          }}
        />

        <Tabs.Screen
          name="search"
          options={{
            title: 'Search',
            tabBarIcon: ({ color }) => (
              <Feather
                name="search"
                size={30}
                color={color}
              />
            ),
            headerShown: false,
          }}
        />

        <Tabs.Screen
          name="library"
          options={{
            title: 'Your Library',
            tabBarIcon: ({ color }) => (
              <MaterialIcons
                name="library-music"
                size={30}
                color={color}
              />
            ),
            headerShown: false,
          }}
        />

        <Tabs.Screen
           name="album"
          options={{
            href: null,
            title: 'Album',
            headerShown: false,
          }}
        />
      </Tabs>

      <PlayerWidget />
    </>
  );
}