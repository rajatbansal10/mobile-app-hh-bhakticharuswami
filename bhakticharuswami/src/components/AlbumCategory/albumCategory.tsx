import { Album } from "@/types/types";
import React from "react";
import { FlatList, Text, View } from 'react-native';
import AlbumCard from "../Album/album";
import styles from './styles';

export type AlbumCategory = {
    title : string,
    albums : Album[]
}

const AlbumCategory = (props : AlbumCategory) => (
    
    <View>
        <Text style={styles.title}>{props.title}</Text>
        <FlatList 
            data = {props.albums}
            renderItem = {({ item })=><AlbumCard album={item} />}
            keyExtractor={( item )=> item.id}
            horizontal 
        />
    </View>
)

export default AlbumCategory