import { useAudio } from "@/context/AudioPlayerContext";
import { formatAudioDuration } from "@/modules/formatAudioDuration";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import { useRouter } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import styles from "./styles";

export default function PlayerScreen() {

  const router = useRouter();

  const {
    status,
    currentSong,
    togglePlayPause,

    // ⭐ NEW
    playNext,

    // ⭐ NEW
    playPrevious,

  } = useAudio();


  const progress =
    status.duration > 0
      ? status.currentTime / status.duration
      : 0;


  return (
    <SafeAreaView style={styles.container}>

      <View style={styles.topBar}>

        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.closeButton}
        >
          <FontAwesome5
            name="chevron-down"
            size={18}
            color="#fff"
          />
        </TouchableOpacity>

      </View>


      <View style={styles.hero}>

        <Image
          source={{ uri: currentSong.imageUri }}
          style={styles.image}
        />

      </View>


      <View style={styles.info}>

        <Text style={styles.title}>
          {currentSong.title}
        </Text>

        <Text style={styles.artist}>
          {currentSong.artist}
        </Text>

      </View>


      <View style={styles.progressSection}>

        <View style={styles.progressTrack}>

          <View
            style={[
              styles.progressFill,
              {
                width: `${progress * 100}%`
              }
            ]}
          />

        </View>


        <View style={styles.timeRow}>

          <Text style={styles.timeText}>
            {formatAudioDuration(status.currentTime)}
          </Text>

          <Text style={styles.timeText}>
            {formatAudioDuration(status.duration)}
          </Text>

        </View>

      </View>


      <View style={styles.controls}>

        {/* ⭐ CHANGED */}
        {/* Previous button now calls playPrevious */}
        <TouchableOpacity
          onPress={playPrevious}
          style={styles.controlButton}
        >

          <FontAwesome5
            name="step-backward"
            size={20}
            color="#fff"
          />

        </TouchableOpacity>


        <TouchableOpacity
          onPress={togglePlayPause}
          style={styles.playButton}
        >

          <FontAwesome5
            name={status.playing ? "pause" : "play"}
            size={24}
            color="#fff"
          />

        </TouchableOpacity>


        {/* ⭐ CHANGED */}
        {/* Next button now calls playNext */}
        <TouchableOpacity
          onPress={playNext}
          style={styles.controlButton}
        >

          <FontAwesome5
            name="step-forward"
            size={20}
            color="#fff"
          />

        </TouchableOpacity>

      </View>

    </SafeAreaView>
  );
}