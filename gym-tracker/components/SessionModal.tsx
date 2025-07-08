import { Text, View, TextInput, TouchableOpacity } from "react-native";
import { useState, useRef, useMemo } from "react";
import { BottomSheetModal, BottomSheetView } from "@gorhom/bottom-sheet";
import { Picker } from "@react-native-picker/picker";
import { format } from "date-fns";
import Colors from "../constants/Colors";
import { useColorScheme } from "./useColorScheme";
import EventSelector from "./EventSelector";

export default function SessionModal() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];

  const bottomSheetRef = useRef<BottomSheetModal>(null);
  const snapPoints = useMemo(() => ["90%"], []);
  const openSheet = () => bottomSheetRef.current?.present();

  // --- States ---
  const [title, setTitle] = useState("");
  const [event, setEvent] = useState("sprint");
  const [sets, setSets] = useState<WorkoutSet[]>([]);

  // --- Add a new empty set ---
  const addSet = () => {
    setSets((prev) => [
      ...prev,
      { distance: "", reps: "", recovery: "", time: "" },
    ]);
  };

  const updateSet = (index: number, field: keyof WorkoutSet, value: string) => {
    const updated = [...sets];
    updated[index][field] = value;
    setSets(updated);
  };

  const today = format(new Date(), "yyyy-MM-dd");

  // --- Fallback title if empty ---
  const displayTitle = title.trim() === "" ? "Untitled Session" : title;

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <BottomSheetView style={{ padding: 20, flex: 1, paddingTop: 0 }}>
        {/* Title */}
        <Text
          style={{
            color: colors.text,
            fontSize: 16,
            marginBottom: 4,
            fontWeight: "600",
            marginTop: 10,
          }}
        >
          Session Title
        </Text>
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="e.g. Sprint Drills"
          placeholderTextColor={colors.subtitle}
          style={{
            backgroundColor: colors.card,
            color: colors.text,
            padding: 12,
            borderRadius: 6,
            marginBottom: 12,
            borderWidth: 1,
            borderColor: colors.subtitle,
          }}
        />

        {/* Date */}
        <Text
          style={{
            color: colors.subtitle,
            marginBottom: 12,
          }}
        >
          Date: {today}
        </Text>

        {/* Event Picker */}
        <Text
          style={{
            color: colors.text,
            marginBottom: 4,
            fontWeight: "600",
          }}
        >
          Event Type
        </Text>
        <EventSelector value={event} onChange={setEvent} />

        {/* Add Set Button */}
        <TouchableOpacity
          onPress={addSet}
          style={{
            backgroundColor: colors.tint,
            padding: 12,
            borderRadius: 6,
            alignItems: "center",
            marginBottom: 16,
          }}
        >
          <Text
            style={{
              color: colors.buttonText,
              fontWeight: "bold",
            }}
          >
            + Add Set
          </Text>
        </TouchableOpacity>

        {/* Sets */}
        {sets.map((set, index) => (
          <View
            key={index}
            style={{
              backgroundColor: colors.card,
              padding: 12,
              borderRadius: 6,
              marginBottom: 12,
              borderWidth: 1,
              borderColor: colors.subtitle,
            }}
          >
            <Text
              style={{
                color: colors.text,
                marginBottom: 4,
                fontWeight: "600",
              }}
            >
              Set {index + 1}
            </Text>
            <TextInput
              placeholder="Distance (m)"
              placeholderTextColor={colors.subtitle}
              value={set.distance}
              onChangeText={(text) => updateSet(index, "distance", text)}
              style={{
                backgroundColor: colors.background,
                color: colors.text,
                padding: 8,
                marginBottom: 8,
                borderRadius: 4,
                borderWidth: 1,
                borderColor: colors.subtitle,
              }}
            />
            <TextInput
              placeholder="Reps"
              placeholderTextColor={colors.subtitle}
              value={set.reps}
              onChangeText={(text) => updateSet(index, "reps", text)}
              style={{
                backgroundColor: colors.background,
                color: colors.text,
                padding: 8,
                marginBottom: 8,
                borderRadius: 4,
                borderWidth: 1,
                borderColor: colors.subtitle,
              }}
            />
            <TextInput
              placeholder="Recovery (s)"
              placeholderTextColor={colors.subtitle}
              value={set.recovery}
              onChangeText={(text) => updateSet(index, "recovery", text)}
              style={{
                backgroundColor: colors.background,
                color: colors.text,
                padding: 8,
                marginBottom: 8,
                borderRadius: 4,
                borderWidth: 1,
                borderColor: colors.subtitle,
              }}
            />
            <TextInput
              placeholder="Time (s)"
              placeholderTextColor={colors.subtitle}
              value={set.time}
              onChangeText={(text) => updateSet(index, "time", text)}
              style={{
                backgroundColor: colors.background,
                color: colors.text,
                padding: 8,
                marginBottom: 8,
                borderRadius: 4,
                borderWidth: 1,
                borderColor: colors.subtitle,
              }}
            />
          </View>
        ))}
      </BottomSheetView>
    </View>
  );
}

type WorkoutSet = {
  distance: string;
  reps: string;
  recovery: string;
  time: string;
};
