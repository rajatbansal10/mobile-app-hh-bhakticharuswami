import AlbumCategory from '@/components/AlbumCategory/albumCategory';
import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const Index = () => {
  const [
    albumCategoriesDataResponse,
    setAlbumCategoriesDataResponse
  ] = useState<any[]>([]);

  const getData = async () => {
    const response = await fetch(
      'https://media.cloudstacksystems.com/metadata/albumCategories.json'
    );

    const data = await response.json();

    setAlbumCategoriesDataResponse(data);
  };

  useEffect(() => {
    getData();
  }, []);

  return (
<SafeAreaView
  style={styles.container}
  edges={[]}
>
      <FlatList
        data={albumCategoriesDataResponse}
        renderItem={({ item }) => (
          <AlbumCategory
            title={item.title}
            albums={item.albums}
          />
        )}
        keyExtractor={(item) => item.id}
      />
    </SafeAreaView>
  );
};

export default Index;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});