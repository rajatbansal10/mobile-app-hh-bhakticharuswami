import { Song } from "@/types/types";
import React from "react";
import {
    Image,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

import styles from "./styles";

export type SongListItemProps = {
  song: Song;

  // 🟢 This is correct
  onPress?: () => void;
};

const SongListItem = ({
  song,
  onPress,
}: SongListItemProps) => {

  return (
    <TouchableOpacity onPress={onPress}>

      <View style={styles.info}>

        <Image
          source={{ uri: song.imageUri }}
          style={styles.image}
        />

        <View style={styles.details}>

          <Text
            style={styles.title}
            numberOfLines={1}
          >
            {song.title}
          </Text>

          <Text
            style={styles.artist}
            numberOfLines={1}
          >
            {song.artist}
          </Text>

        </View>

      </View>

    </TouchableOpacity>
  );
};

export default SongListItem;