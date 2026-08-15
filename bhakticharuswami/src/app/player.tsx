import PlayerScreen from "@/screens/PlayerScreen/PlayerScreen";
import { Stack } from "expo-router";
import React from "react";

export default function PlayerRoute() {
  return (
    <>
      <Stack.Screen
        options={{
          headerShown: false,
        }}
      />

      <PlayerScreen />
    </>
  );
}