import { Album } from "@/types/types";
import { useRouter } from "expo-router";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import styles from './styles';

export type AlbumProps = {
    album: Album
}

const AlbumCard = (props: AlbumProps) => {
  const router = useRouter();

  return (
    <TouchableOpacity
      onPress={() => {
        router.push({
          pathname: "/album",
          params: {
            id: props.album.id,
            imageUri: props.album.imageUri,
            albumName: props.album.albumName,
            songJSONFileUri: props.album.songJSONFileUri
          },
        });
      }}
    >
      <View style={styles.container}>
        <Image
          source={{ uri: props.album.imageUri }}
          style={styles.image}
        />

        <Text style={styles.text}>
          {props.album.albumName}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default AlbumCard