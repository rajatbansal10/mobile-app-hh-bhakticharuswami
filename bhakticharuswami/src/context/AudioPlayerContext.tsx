import {
  setAudioModeAsync,
  useAudioPlayer,
  useAudioPlayerStatus,
} from "expo-audio";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { Song } from "@/types/types";

const AudioContext = createContext<any>(null);

export const AudioProvider = ({ children }: any) => {

  const player = useAudioPlayer();
  const status = useAudioPlayerStatus(player);

  const [currentSong, setCurrentSong] =
    useState<Song | null>(null);

  // ⭐ CHANGED
  // Stores the songs that belong to the current playback queue.
  const [playlist, setPlaylist] =
    useState<Song[]>([]);

  useEffect(() => {

    setAudioModeAsync({
      playsInSilentMode: true,
      shouldPlayInBackground: true,
      interruptionMode: 'doNotMix',
    });

  }, []);

  const playSong = (song: Song, playlist: Song[]) => {

    if (currentSong?.audioUri !== song.audioUri) {

      player.replace({
        uri: song.audioUri,
      });

      setCurrentSong(song);

      // ⭐ CHANGED
      // Save the complete playlist in the AudioProvider.
      setPlaylist(playlist);

      player.setActiveForLockScreen(true, {
        // ⭐ CHANGED
        // Use song instead of currentSong because currentSong
        // has not updated yet at this point.
        title: song.title,

        artist: song.artist,

        albumTitle: 'Canto 1',

        // artworkUrl: song.imageUri,
      });
    }

    player.play();
  };


  // ⭐ NEW
  // Play the next song in the playlist.
  const playNext = () => {

    if (!currentSong || playlist.length === 0) {
      return;
    }

    const currentIndex = playlist.findIndex(
      (song) => song.id === currentSong.id
    );

    // No next song
    if (currentIndex === -1) {
      return;
    }

    const nextIndex = currentIndex + 1;

    // Reached the end of the playlist
    if (nextIndex >= playlist.length) {
      return;
    }

    const nextSong = playlist[nextIndex];

    // Play the next song
    player.replace({
      uri: nextSong.audioUri,
    });

    setCurrentSong(nextSong);

    player.setActiveForLockScreen(true, {
      title: nextSong.title,
      artist: nextSong.artist,
      albumTitle: 'Canto 1',
      // artworkUrl: nextSong.imageUri,
    });

    player.play();
  };


  // ⭐ NEW
  // Play the previous song in the playlist.
  const playPrevious = () => {

    if (!currentSong || playlist.length === 0) {
      return;
    }

    const currentIndex = playlist.findIndex(
      (song) => song.id === currentSong.id
    );

    // No previous song
    if (currentIndex === -1) {
      return;
    }

    const previousIndex = currentIndex - 1;

    // Already at first song
    if (previousIndex < 0) {
      return;
    }

    const previousSong = playlist[previousIndex];

    // Play the previous song
    player.replace({
      uri: previousSong.audioUri,
    });

    setCurrentSong(previousSong);

    player.setActiveForLockScreen(true, {
      title: previousSong.title,
      artist: previousSong.artist,
      albumTitle: 'Canto 1',
      // artworkUrl: previousSong.imageUri,
    });

    player.play();
  };


  const togglePlayPause = () => {

    if (status.playing) {

      player.pause();

      player.setActiveForLockScreen(false);

    } else {

      player.play();

    }
  };


  return (
    <AudioContext.Provider
      value={{
        player,
        status,
        currentSong,

        // ⭐ CHANGED
        // Make playlist available if you need it elsewhere.
        playlist,

        playSong,

        // ⭐ NEW
        playNext,
        playPrevious,

        togglePlayPause,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
};


export const useAudio = () => {
  return useContext(AudioContext);
};