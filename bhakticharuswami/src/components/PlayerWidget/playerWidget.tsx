import { useAudio } from '@/context/AudioPlayerContext';

import FontAwesome5 from '@expo/vector-icons/FontAwesome5';

import { useRouter } from 'expo-router';

import React from 'react';

import {
  Image,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import styles from './styles';

const TAB_BAR_HEIGHT = 60;

const PlayerWidget = () => {
  const {
    status,
    currentSong,
    togglePlayPause,
  } = useAudio();

  const router = useRouter();

  const insets = useSafeAreaInsets();

  if (!currentSong) {
    return null;
  }

  const progress =
    status.duration > 0
      ? status.currentTime / status.duration
      : 0;

  return (
    <View
      style={[
        styles.container,
        {
          bottom: TAB_BAR_HEIGHT + insets.bottom,
        },
      ]}
    >
      {/* Progress */}
      <View
        style={[
          styles.progress,
          {
            width: `${progress * 100}%`,
          },
        ]}
      />

      {/* Player Row */}
      <View style={styles.row}>

        {/* Album Image */}
        <Image
          source={{
            uri: currentSong.imageUri,
          }}
          style={styles.image}
        />

        <View style={styles.rightContainer}>

          {/* Song Information */}
          <View style={styles.nameContainer}>
            <TouchableOpacity
              onPress={() => {
                router.push('/player');
              }}
            >
              <Text
                style={styles.title}
                numberOfLines={1}
              >
                {currentSong.title}
              </Text>

              <Text
                style={styles.artist}
                numberOfLines={1}
              >
                {currentSong.artist}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Controls */}
          <View style={styles.iconsContainer}>
            <TouchableOpacity
              onPress={togglePlayPause}
            >
              <FontAwesome5
                name={
                  status.playing
                    ? 'pause'
                    : 'play'
                }
                size={24}
                color="black"
              />
            </TouchableOpacity>
          </View>

        </View>
      </View>
    </View>
  );
};

export default PlayerWidget;