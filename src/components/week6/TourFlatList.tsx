import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleProp,
  Text,
  View,
  ViewStyle,
} from "react-native";
import TourItem, { TourData } from "./TourItem";

type Props = {
  style?: StyleProp<ViewStyle>;
};

export default function TourFlatList(props: Props) {
  const [onlineTours, setOnlineTours] = useState<TourData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadOnlineTours = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(
        "https://raw.githubusercontent.com/arc6828/myreactnative/master/assets/json/trips.json"
      );

      if (!response.ok) {
        throw new Error("HTTP Error: " + response.status);
      }

      const data: TourData[] = await response.json();
      const cleanedData = data.map((item) => ({
        ...item,
        uri: item.uri ? item.uri.trim() : "",
      }));

      console.log("Load Data:", cleanedData);

      setOnlineTours(cleanedData);
    } catch (err) {
      console.log("ERROR:", err);
      setError("Unable to load tours. Please check your internet connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOnlineTours();
  }, []);

  return (
    <View style={props.style}>
      <Text style={{ fontSize: 20 }}>Tour with FlatList</Text>
      <Text style={{ color: "gray" }}>
        Let find out what most interesting things
      </Text>

      {loading ? (
        <ActivityIndicator style={{ marginTop: 20 }} size="small" />
      ) : error ? (
        <Text style={{ color: "red", marginTop: 20 }}>{error}</Text>
      ) : (
        <FlatList
          style={{ marginTop: 20 }}
          horizontal={true}
          data={onlineTours}
          renderItem={({ item, index }) => (
            <TourItem item={item} index={index} />
          )}
          keyExtractor={(item) => String(item.id)}
        />
      )}
    </View>
  );
}
