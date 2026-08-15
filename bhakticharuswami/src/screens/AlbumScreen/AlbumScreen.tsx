import SongListItem from '@/components/SongListItem/songListItem';
import { useAudio } from '@/context/AudioPlayerContext';
import { useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { FlatList, Image, Text, View } from 'react-native';
import styles from './style';

const AlbumScreen = () => {

  const { id, imageUri, albumName, songJSONFileUri } =
    useLocalSearchParams<{
      id: string;
      imageUri: string;
      albumName: string;
      songJSONFileUri: string;
    }>();

  // ⭐ CHANGED
  // Renamed songs -> albumSongs to make its purpose clearer.
  const [albumSongs, setAlbumSongs] = useState([]);

  const { playSong } = useAudio();

  const getData = async () => {
    const response = await fetch(songJSONFileUri);
    const data = await response.json();

    // ⭐ CHANGED
    setAlbumSongs(data);
  };

  useEffect(() => {
    getData();
  }, [songJSONFileUri]);

  return (
    <FlatList
      // ⭐ CHANGED
      data={albumSongs}

      renderItem={({ item }) => (
        <SongListItem
          song={item}

          // ⭐ CHANGED
          // Pass the selected song AND the complete album playlist.
          onPress={() => playSong(item, albumSongs)}
        />
      )}

      keyExtractor={(item) => item.id}

      ListHeaderComponent={
        <View>
          <Image
            source={{ uri: imageUri }}
            style={styles.image}
          />

          <Text>{albumName}</Text>
        </View>
      }
    />
  );
};

export default AlbumScreen;