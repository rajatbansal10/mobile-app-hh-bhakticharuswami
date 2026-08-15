import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const Index = () => {
   const router = useRouter();
  return (
    <View>
      <Text onPress={() => router.push('/englishAlbumCategoriesRoute')}>English Lectures</Text>

    </View>
  )
}

export default Index

const styles = StyleSheet.create({})