import React, { useState } from "react";
import {
  Alert,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Bmi() {
  const [weight, setWeight] = useState("70");
  const [height, setHeight] = useState("170");
  const [bmi, setBmi] = useState("0");
  const [text, setText] = useState("-");

  const onPressButton = () => {
    const w = Number(weight);
    const h = Number(height);

    if (
      !Number.isFinite(w) ||
      !Number.isFinite(h) ||
      w <= 0 ||
      h <= 0
    ) {
      Alert.alert(
        "Invalid Input",
        "Please enter a valid weight and height."
      );
      return;
    }

    const output = w / ((h / 100) * (h / 100));

    setBmi(output.toFixed(2));

    let description = "";

    if (output < 18.5) {
      description = "Underweight";
    } else if (output < 25) {
      description = "Normal";
    } else if (output < 30) {
      description = "Overweight";
    } else if (output < 35) {
      description = "Obese";
    } else {
      description = "Extremely Obese";
    }

    setText(description);
  };

  return (
    <View>

      {/* Student Information */}
      <View style={{ marginBottom: 10 }}>
        <Text style={{ fontSize: 20 }}>
          Ratchanon_Thongpanao
        </Text>

        <Text style={{ fontSize: 18 }}>
          67122420035
        </Text>
      </View>

      {/* Row 1: Weight */}
      <View
        style={{
          backgroundColor: "white",
          padding: 20,
          borderRadius: 10,
          height: 100,
          justifyContent: "space-around",
          marginTop: 20,
        }}
      >
        <Text style={{ fontSize: 18 }}>
          Weight (kg.)
        </Text>

        <TextInput
          style={{ fontSize: 20 }}
          keyboardType="numeric"
          placeholder="Input your Weight..."
          value={weight}
          onChangeText={(newWeight) =>
            setWeight(newWeight)
          }
        />
      </View>

      {/* Row 2: Height */}
      <View
        style={{
          backgroundColor: "white",
          padding: 20,
          borderRadius: 10,
          height: 100,
          justifyContent: "space-around",
          marginTop: 20,
        }}
      >
        <Text style={{ fontSize: 18 }}>
          Height (cm.)
        </Text>

        <TextInput
          style={{ fontSize: 20 }}
          keyboardType="numeric"
          placeholder="Input your Height..."
          value={height}
          onChangeText={(newHeight) =>
            setHeight(newHeight)
          }
        />
      </View>

      {/* Row 3: BMI Result */}
      <View
        style={{
          flexDirection: "row",
          marginVertical: 20,
        }}
      >

        {/* BMI Value */}
        <View
          style={{
            flex: 1,
            backgroundColor: "white",
            borderRadius: 10,
            height: 100,
            justifyContent: "center",
            alignItems: "center",
            marginRight: 10,
          }}
        >
          <Text style={{ fontSize: 25 }}>
            {bmi}
          </Text>
        </View>

        {/* BMI Description */}
        <View
          style={{
            flex: 1,
            backgroundColor: "white",
            borderRadius: 10,
            height: 100,
            justifyContent: "center",
            alignItems: "center",
            marginLeft: 10,
            padding: 10,
          }}
        >
          <Text
            style={{
              fontSize: 20,
              textAlign: "center",
            }}
          >
            {text}
          </Text>
        </View>

      </View>

      {/* Row 4: Calculate Button */}
      <TouchableOpacity
        onPress={onPressButton}
        activeOpacity={0.7}
      >
        <View
          style={{
            padding: 20,
            backgroundColor: "blue",
            borderRadius: 40,
          }}
        >
          <Text
            style={{
              fontSize: 25,
              textAlign: "center",
              color: "white",
            }}
          >
            Calculate
          </Text>
        </View>
      </TouchableOpacity>

    </View>
  );
}
