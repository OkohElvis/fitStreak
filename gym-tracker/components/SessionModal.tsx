import {
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Keyboard,
  TouchableWithoutFeedback,
} from "react-native";
import { useState, useRef, useMemo } from "react";
import { BottomSheetModal, BottomSheetScrollView } from "@gorhom/bottom-sheet";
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
      { distances: [{ value: "", reps: "", recovery: "", time: [] }] },
    ]);
  };

  // Handlers for distances
  const updateDistanceValue = (
    setIndex: number,
    distanceIndex: number,
    value: string
  ) => {
    const updated = [...sets];
    updated[setIndex].distances[distanceIndex].value = value;
    setSets(updated);
  };

  const updateDistanceField = (
    setIndex: number,
    distanceIndex: number,
    field: keyof Omit<DistanceEntry, "value" | "time">,
    value: string
  ) => {
    const updated = [...sets];
    updated[setIndex].distances[distanceIndex][field] = value;
    // If reps is updated, adjust the time array length
    if (field === "reps") {
      const repsNum = parseInt(value) || 0;
      const currentTimes =
        updated[setIndex].distances[distanceIndex].time || [];
      if (repsNum > currentTimes.length) {
        updated[setIndex].distances[distanceIndex].time = [
          ...currentTimes,
          ...Array(repsNum - currentTimes.length).fill(""),
        ];
      } else {
        updated[setIndex].distances[distanceIndex].time = currentTimes.slice(
          0,
          repsNum
        );
      }
    }
    setSets(updated);
  };

  const updateDistanceTime = (
    setIndex: number,
    distanceIndex: number,
    timeIndex: number,
    value: string
  ) => {
    const updated = [...sets];
    const times = updated[setIndex].distances[distanceIndex].time || [];
    times[timeIndex] = value;
    updated[setIndex].distances[distanceIndex].time = times;
    setSets(updated);
  };

  const addDistanceField = (setIndex: number) => {
    const updated = [...sets];
    updated[setIndex].distances.push({
      value: "",
      reps: "",
      recovery: "",
      time: [],
    });
    setSets(updated);
  };

  const removeDistanceField = (setIndex: number, distanceIndex: number) => {
    const updated = [...sets];
    if (updated[setIndex].distances.length > 1) {
      updated[setIndex].distances.splice(distanceIndex, 1);
      setSets(updated);
    }
  };

  const today = format(new Date(), "yyyy-MM-dd");

  // --- Fallback title if empty ---
  const displayTitle = title.trim() === "" ? "Untitled Session" : title;

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <BottomSheetScrollView
          contentContainerStyle={{ padding: 20, paddingBottom: 500 }}
          keyboardShouldPersistTaps="handled"
        >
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

          {/* Conditional rendering based on event type */}
          {event === "sprint" && (
            <>
              {/* Sprint workout form (current form) */}
              {sets.map((set, setIndex) => (
                <View
                  key={setIndex}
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
                    Set {setIndex + 1}
                  </Text>
                  {/* Header Row */}
                  <View style={{ flexDirection: "row", marginBottom: 4 }}>
                    <View style={{ flex: 1, alignItems: "center" }}>
                      <Text
                        style={{ color: colors.subtitle, fontWeight: "bold" }}
                      >
                        Distance
                      </Text>
                    </View>
                    <View style={{ flex: 1, alignItems: "center" }}>
                      <Text
                        style={{ color: colors.subtitle, fontWeight: "bold" }}
                      >
                        Reps
                      </Text>
                    </View>
                    <View style={{ flex: 1, alignItems: "center" }}>
                      <Text
                        style={{ color: colors.subtitle, fontWeight: "bold" }}
                      >
                        Recovery
                      </Text>
                    </View>
                  </View>
                  {/* Distance Rows */}
                  {set.distances.map((distance, dIdx) => (
                    <View
                      key={dIdx}
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        marginBottom: 8,
                      }}
                    >
                      {/* Distance value */}
                      <View style={{ flex: 1, marginHorizontal: 2 }}>
                        <TextInput
                          placeholder={`Distance ${
                            set.distances.length > 1 ? dIdx + 1 : ""
                          } (m)`}
                          placeholderTextColor={colors.subtitle}
                          value={distance.value}
                          onChangeText={(text) =>
                            updateDistanceValue(setIndex, dIdx, text)
                          }
                          keyboardType="numeric"
                          style={{
                            backgroundColor: colors.background,
                            color: colors.text,
                            padding: 8,
                            borderRadius: 4,
                            borderWidth: 1,
                            borderColor: colors.subtitle,
                            textAlign: "center",
                            flex: 1,
                          }}
                        />
                      </View>
                      {/* Reps */}
                      <View style={{ flex: 1, marginHorizontal: 2 }}>
                        <TextInput
                          placeholder="Reps"
                          placeholderTextColor={colors.subtitle}
                          value={distance.reps}
                          onChangeText={(text) =>
                            updateDistanceField(setIndex, dIdx, "reps", text)
                          }
                          keyboardType="numeric"
                          style={{
                            backgroundColor: colors.background,
                            color: colors.text,
                            padding: 8,
                            borderRadius: 4,
                            borderWidth: 1,
                            borderColor: colors.subtitle,
                            textAlign: "center",
                          }}
                        />
                      </View>
                      {/* Recovery */}
                      <View style={{ flex: 1, marginHorizontal: 2 }}>
                        <TextInput
                          placeholder="Recovery (s)"
                          placeholderTextColor={colors.subtitle}
                          value={distance.recovery}
                          onChangeText={(text) =>
                            updateDistanceField(
                              setIndex,
                              dIdx,
                              "recovery",
                              text
                            )
                          }
                          keyboardType="numeric"
                          style={{
                            backgroundColor: colors.background,
                            color: colors.text,
                            padding: 8,
                            borderRadius: 4,
                            borderWidth: 1,
                            borderColor: colors.subtitle,
                            textAlign: "center",
                          }}
                        />
                      </View>
                      {/* Remove distance button */}
                      {set.distances.length > 1 && (
                        <TouchableOpacity
                          onPress={() => removeDistanceField(setIndex, dIdx)}
                          style={{ marginLeft: 4 }}
                        >
                          <Text style={{ color: "red", fontWeight: "bold" }}>
                            ×
                          </Text>
                        </TouchableOpacity>
                      )}
                    </View>
                  ))}
                  {/* Add Distance Button */}
                  <TouchableOpacity
                    onPress={() => addDistanceField(setIndex)}
                    style={{ alignSelf: "flex-start", marginBottom: 8 }}
                  >
                    <Text style={{ color: colors.tint, fontWeight: "bold" }}>
                      + Add Distance
                    </Text>
                  </TouchableOpacity>
                  {/* Time Inputs for each distance */}
                  {set.distances.map((distance, dIdx) => (
                    <View key={dIdx + "-times"} style={{ marginBottom: 8 }}>
                      {(parseInt(distance.reps) || 0) > 0 ? (
                        <>
                          <Text
                            style={{
                              color: colors.subtitle,
                              fontWeight: "bold",
                              marginBottom: 4,
                            }}
                          >
                            Enter time for each rep (Distance{" "}
                            {set.distances.length > 1 ? dIdx + 1 : ""}):
                          </Text>
                          <View
                            style={{
                              flexDirection: "row",
                              flexWrap: "wrap",
                              gap: 8,
                            }}
                          >
                            {Array.from({
                              length: parseInt(distance.reps) || 0,
                            }).map((_, repIndex) => (
                              <TextInput
                                key={repIndex}
                                placeholder={`Rep ${repIndex + 1} (s)`}
                                placeholderTextColor={colors.subtitle}
                                value={distance.time[repIndex] || ""}
                                onChangeText={(text) =>
                                  updateDistanceTime(
                                    setIndex,
                                    dIdx,
                                    repIndex,
                                    text
                                  )
                                }
                                keyboardType="numeric"
                                style={{
                                  backgroundColor: colors.background,
                                  color: colors.text,
                                  padding: 8,
                                  marginBottom: 8,
                                  borderRadius: 4,
                                  borderWidth: 1,
                                  borderColor: colors.subtitle,
                                  minWidth: 80,
                                  textAlign: "center",
                                  marginRight: 8,
                                }}
                              />
                            ))}
                          </View>
                        </>
                      ) : (
                        <Text
                          style={{
                            color: colors.subtitle,
                            fontStyle: "italic",
                            marginBottom: 8,
                          }}
                        >
                          Enter number of reps for Distance{" "}
                          {set.distances.length > 1 ? dIdx + 1 : ""} to add time
                          fields.
                        </Text>
                      )}
                    </View>
                  ))}
                </View>
              ))}
            </>
          )}
          {event === "jump" && (
            <View style={{ alignItems: "center", marginTop: 32 }}>
              <Text
                style={{
                  color: colors.text,
                  fontSize: 18,
                  fontWeight: "bold",
                  marginBottom: 12,
                }}
              >
                Jump Workout Coming Soon!
              </Text>
              {/* You can add a different form or inputs for jump workouts here */}
            </View>
          )}
        </BottomSheetScrollView>
      </View>
    </TouchableWithoutFeedback>
  );
}

// Update WorkoutSet type

type DistanceEntry = {
  value: string;
  reps: string;
  recovery: string;
  time: string[];
};

type WorkoutSet = {
  distances: DistanceEntry[];
};
