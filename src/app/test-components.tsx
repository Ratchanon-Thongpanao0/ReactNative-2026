import React from "react";
import {
  Alert,
  Button,
  Image,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { FontAwesome6 } from "@react-native-vector-icons/fontawesome6";

export default function TestComponent() {
  const imageUrl = "https://reactnative.dev/img/tiny_logo.png";

  return (
    <ScrollView style={{ margin: 20 }}>
      {/* หน้า 13 : TextInput */}
      <TextInput
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        maxLength={30}
        multiline={false}
        placeholder="Please enter your email"
        returnKeyType="next"
        onChangeText={(text) => {}}
        defaultValue="Default text"
      />

      {/* หน้า 18 : Button */}
      <Button
        title="Press me"
        onPress={() => Alert.alert("Simple Button pressed")}
        color="#665544"
      />

      {/* หน้า 19 : Text */}
      <Text>Hello World</Text>

      {/* หน้า 20 : Image */}
      <Image
        source={{ uri: imageUrl }}
        style={{ width: 50, height: 50 }}
        onError={(e) => console.log("Image Error:", e.nativeEvent.error)}
      />

      {/* หน้า 21 : Image Rounded */}
      <View style={{ flexDirection: "column" }}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginTop: 50,
          }}
        >
          <Image
            style={{ width: 100, height: 50 }}
            source={{ uri: imageUrl }}
          />

          <Image
            style={{ width: 100, height: 100 }}
            source={{ uri: imageUrl }}
          />

          <Image
            style={{
              width: 100,
              height: 100,
              borderRadius: 100 / 2,
            }}
            source={{ uri: imageUrl }}
          />
        </View>
      </View>

      {/* หน้า 22 : Image Full Width */}
      <View style={{ flexDirection: "column" }}>
        {/* Cover 3:2 */}
        <View
          style={{
            flexDirection: "row",
            marginTop: 20,
          }}
        >
          <Image
            style={{
              flex: 1,
              resizeMode: "cover",
              aspectRatio: 3 / 2,
            }}
            source={{ uri: imageUrl }}
          />
        </View>

        {/* Cover 16:4 */}
        <View
          style={{
            flexDirection: "row",
            marginTop: 20,
          }}
        >
          <Image
            style={{
              flex: 1,
              resizeMode: "cover",
              aspectRatio: 16 / 4,
            }}
            source={{ uri: imageUrl }}
          />
        </View>

        {/* Contain 16:4 */}
        <View
          style={{
            flexDirection: "row",
            marginTop: 20,
            backgroundColor: "gray",
          }}
        >
          <Image
            style={{
              flex: 1,
              resizeMode: "contain",
              aspectRatio: 16 / 4,
            }}
            source={{ uri: imageUrl }}
          />
        </View>
      </View>

      {/* หน้า 23 : FontAwesome Icon */}
      <View style={{ alignItems: "center", marginTop: 20 }}>
        <FontAwesome6 name="heart" size={32} color="orange" iconStyle="solid" />
        <Text>หัวใจ</Text>
      </View>

      {/* Text Icon */}
      <View
        style={{
          height: 50,
          width: 50,
          borderRadius: 25,
          backgroundColor: "red",
          justifyContent: "center",
          alignItems: "center",
          marginTop: 20,
        }}
      >
        <Text style={{ fontSize: 15, color: "white" }}>หัวใจ</Text>
      </View>
    </ScrollView>
  );
}
