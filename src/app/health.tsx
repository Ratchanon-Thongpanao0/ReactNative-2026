import React from "react";
import { ScrollView, View } from "react-native";

import Bmi from "../components/week5/Bmi";
import Heartbeat from "../components/week5/Heartbeat";

export default function Health() {
  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: "lightblue",
      }}
      contentContainerStyle={{
        flexGrow: 1,
        justifyContent: "center",
        padding: 20,
      }}
      keyboardShouldPersistTaps="handled"
    >
      <View>
        <Bmi />
        <Heartbeat />
      </View>
    </ScrollView>
  );
}
