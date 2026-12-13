import { View, Text, TouchableOpacity } from "react-native";
import { useState } from "react";
import Colors from "@/constants/Colors";

export default function EventSelector({
  value,
  onChange,
}: {
  value: string;
  onChange: (val: string) => void;
}) {
  const options = ["sprint", "jump"];

  return (
    <View style={{ flexDirection: "row", marginBottom: 16 }}>
      {options.map((option, idx) => {
        const isActive = option === value;
        return (
          <TouchableOpacity
            key={option}
            onPress={() => onChange(option)}
            style={{
              flex: 1,
              backgroundColor: isActive ? Colors.dark.tint : "#ccc",
              paddingVertical: 10,
              alignItems: "center",
              borderRadius: 8,
              marginRight: idx === 0 ? 8 : 0,
            }}
          >
            <Text
              style={{
                color: "#fff",
                fontWeight: "600",
                textTransform: "capitalize",
              }}
            >
              {option}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
