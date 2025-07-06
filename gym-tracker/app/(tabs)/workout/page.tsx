// app/(tabs)/workout/page.tsx or index.tsx (depending on how you're routing)

import { Text, View } from "@/components/Themed";
import { ScrollView, TouchableOpacity } from "react-native";
import { workoutStyles } from "@/styles/WorkoutScreen.styles";
import { BottomSheetModal, BottomSheetView } from "@gorhom/bottom-sheet";
import { useMemo, useRef, useCallback } from "react";

export default function WorkoutScreen() {
  const bottomSheetRef = useRef<BottomSheetModal>(null);

  const snapPoints = useMemo(() => ["90%"], []);

  const openSheet = () => bottomSheetRef.current?.present();
  const handleStartWorkout = () => {
    console.log(snapPoints); // Replace with navigation or state logic later
  };

  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={workoutStyles.container}>
        <Text style={workoutStyles.title}>Start Session</Text>
        <TouchableOpacity
          style={workoutStyles.button}
          onPress={() => {
            openSheet();
            handleStartWorkout();
          }}
        >
          <Text style={workoutStyles.buttonText}>Start New Session</Text>
        </TouchableOpacity>

        <Text style={workoutStyles.sectionTitle}>Sessions</Text>
        <View style={workoutStyles.row}>
          <TouchableOpacity style={workoutStyles.card}>
            <Text style={workoutStyles.cardText}>New Session</Text>
          </TouchableOpacity>
          <TouchableOpacity style={workoutStyles.card}>
            <Text style={workoutStyles.cardText}>Saved Sessions</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <BottomSheetModal
        ref={bottomSheetRef}
        index={0}
        snapPoints={["90%"]}
        backgroundStyle={{ backgroundColor: "#1c1c1e" }}
        enablePanDownToClose={true}
      >
        <BottomSheetView style={workoutStyles.sheetContent}>
          <Text style={workoutStyles.sheetTitle}>Create a New Session</Text>
        </BottomSheetView>
      </BottomSheetModal>
    </View>
  );
}
