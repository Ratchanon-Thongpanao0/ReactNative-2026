import React, { useState } from "react";
import { Button, FlatList, Image, Text, View } from "react-native";

type Post = {
  id: number;
  username: string;
  content: string;
  image?: string;
};

const posts: Post[] = [
  {
    id: 1,
    username: "User 1",
    content: "This is the first post.",
    image: "https://picsum.photos/200",
  },
  {
    id: 2,
    username: "User 2",
    content: "Second post with an image!",
    image: "https://picsum.photos/210",
  },
  {
    id: 3,
    username: "User 3",
    content: "Third post with an image!",
    image: "https://picsum.photos/220",
  },
  {
    id: 4,
    username: "User 4",
    content: "Fourth post with an image!",
    image: "https://picsum.photos/230",
  },
];

const Item = ({ item }: { item: Post }) => (
  <View style={{ padding: 20, borderBottomWidth: 1, borderBottomColor: "#ccc" }}>
    {item.image && (
      <Image
        source={{ uri: item.image }}
        style={{ width: 100, height: 100, resizeMode: "cover" }}
      />
    )}
    <Text style={{ fontSize: 18, fontWeight: "bold" }}>{item.username}</Text>
    <Text style={{ marginVertical: 5 }}>{item.content}</Text>
  </View>
);

const Item2 = ({ item }: { item: Post }) => (
  <View
    style={{
      padding: 20,
      borderBottomWidth: 1,
      borderBottomColor: "#ccc",
      flexDirection: "row",
    }}
  >
    <View style={{ flexDirection: "row", flex: 1, paddingRight: 20 }}>
      {item.image && (
        <Image
          source={{ uri: item.image }}
          style={{ flex: 1, resizeMode: "cover", aspectRatio: 1 / 1 }}
        />
      )}
    </View>
    <View style={{ flex: 3 }}>
      <Text style={{ fontSize: 18, fontWeight: "bold" }}>{item.username}</Text>
      <Text style={{ marginVertical: 5 }}>{item.content}</Text>
    </View>
  </View>
);

const Item3 = ({ item }: { item: Post }) => (
  <View
    style={{
      padding: 20,
      borderBottomWidth: 1,
      borderBottomColor: "#ccc",
      flexDirection: "column",
      flex: 1,
    }}
  >
    <View style={{ flexDirection: "row" }}>
      {item.image && (
        <Image
          source={{ uri: item.image }}
          style={{ flex: 1, resizeMode: "cover", aspectRatio: 1 / 1 }}
        />
      )}
    </View>
    <View style={{ flex: 1, paddingTop: 10, alignItems: "stretch" }}>
      <Text style={{ fontSize: 18, fontWeight: "bold" }}>{item.username}</Text>
      <Text style={{ marginVertical: 5 }}>{item.content}</Text>
    </View>
  </View>
);

const FlatListExample = () => {
  const [mode, setMode] = useState(0);

  const numColumns = mode === 3 ? 2 : 1;

  const onNext = () => {
    setMode((prevMode) => (prevMode + 1) % 4);
  };

  const renderItem = ({ item }: { item: Post }) => {
    if (mode === 0) {
      return <Item item={item} />;
    }
    if (mode === 1) {
      return <Item2 item={item} />;
    }
    return <Item3 item={item} />;
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <FlatList
        key={`flatlist-${numColumns}`}
        data={posts}
        renderItem={renderItem}
        keyExtractor={(item) => String(item.id)}
        numColumns={numColumns}
        horizontal={false}
      />
      <Button title="NEXT" onPress={onNext} />
    </View>
  );
};

export default FlatListExample;
