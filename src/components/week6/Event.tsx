import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  ImageSourcePropType,
  StyleProp,
  Text,
  View,
  ViewStyle,
} from "react-native";

type EventData = {
  id: string;
  title: string;
  uri: string;
  month: string;
  date: string;
  datetime: string;
  place: string;
};

type Props = {
  style?: StyleProp<ViewStyle>;
};

const FALLBACK_EVENT_IMAGES: Record<string, ImageSourcePropType> = {
  "event-1.jpg": require("../../assets/week6/event-1.jpg"),
  "event-2.jpg": require("../../assets/week6/event-2.jpg"),
  "event-3.jpg": require("../../assets/week6/event-3.jpg"),
  "event-4.jpg": require("../../assets/week6/event-4.jpg"),
  "event-5.jpg": require("../../assets/week6/event-5.jpg"),
};

function getFallbackEventImage(uri: string): ImageSourcePropType {
  const filename = uri.split("/").pop() ?? "";
  return (
    FALLBACK_EVENT_IMAGES[filename] ?? FALLBACK_EVENT_IMAGES["event-1.jpg"]
  );
}

function EventCard({ item }: { item: EventData }) {
  const [useFallback, setUseFallback] = useState(false);
  const imageUri = item.uri ? item.uri.trim() : "";

  return (
    <View style={{ marginRight: 10, width: 300 }}>
      <Image
        source={
          !useFallback && imageUri
            ? { uri: imageUri }
            : getFallbackEventImage(imageUri)
        }
        style={{
          width: 300,
          height: 150,
          borderTopLeftRadius: 10,
          borderTopRightRadius: 10,
          backgroundColor: "#e0e0e0",
        }}
        resizeMode="cover"
        onLoad={() => console.log("Image loaded:", imageUri)}
        onError={(e) => {
          console.log("Image error:", imageUri);
          console.log(e.nativeEvent.error);
          if (!useFallback) {
            setUseFallback(true);
          }
        }}
      />
      <View
        style={{
          flexDirection: "row",
          borderWidth: 1,
          borderColor: "#cccccc",
          borderBottomLeftRadius: 10,
          borderBottomRightRadius: 10,
          backgroundColor: "white",
        }}
      >
        {/* Date */}
        <View style={{ padding: 10 }}>
          <Text
            style={{
              fontSize: 16,
              color: "red",
              textAlign: "center",
            }}
          >
            {item.month}
          </Text>
          <Text
            style={{
              fontSize: 16,
              color: "gray",
              textAlign: "center",
            }}
          >
            {item.date}
          </Text>
        </View>

        {/* Event Information */}
        <View style={{ padding: 10, flex: 1 }}>
          <Text
            style={{
              fontSize: 16,
              color: "black",
              fontWeight: "bold",
            }}
          >
            {item.title}
          </Text>
          <Text style={{ color: "gray" }}>{item.datetime}</Text>
          <Text style={{ color: "gray" }}>{item.place}</Text>
        </View>
      </View>
    </View>
  );
}

export default function Event(props: Props) {
  const [onlineEvents, setOnlineEvents] = useState<EventData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadOnlineEvents = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(
        "https://raw.githubusercontent.com/arc6828/myreactnative/master/assets/json/events.json"
      );

      if (!response.ok) {
        throw new Error("HTTP Error: " + response.status);
      }

      const data: EventData[] = await response.json();
      const cleanedData = data.map((item) => ({
        ...item,
        uri: item.uri ? item.uri.trim() : "",
      }));

      console.log("Load Events:", cleanedData);

      setOnlineEvents(cleanedData);
    } catch (err) {
      console.log("ERROR:", err);
      setError("Unable to load events. Please check your internet connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOnlineEvents();
  }, []);

  return (
    <View style={props.style}>
      <Text style={{ fontSize: 20 }}>Up Coming Events</Text>
      <Text style={{ color: "gray" }}>
        What's the Worst That Could Happen!
      </Text>

      {loading ? (
        <ActivityIndicator style={{ marginTop: 20 }} size="small" />
      ) : error ? (
        <Text style={{ color: "red", marginTop: 20 }}>{error}</Text>
      ) : (
        <FlatList
          style={{ marginTop: 20 }}
          horizontal={true}
          data={onlineEvents}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => <EventCard item={item} />}
        />
      )}
    </View>
  );
}
