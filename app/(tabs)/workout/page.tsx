// app/(tabs)/workout/page.tsx or index.tsx (depending on how you're routing)

import { Text, View } from "@/components/Themed";
import { ScrollView, TouchableOpacity } from "react-native";
import { createWorkoutStyles } from "@/styles/WorkoutScreen.styles";
import { BottomSheetModal, BottomSheetView } from "@gorhom/bottom-sheet";
import { useMemo, useRef, useCallback } from "react";
import { useColorScheme } from "@/components/useColorScheme";
import Colors from "@/constants/Colors";
import SessionModal from "@/components/SessionModal";

export default function WorkoutScreen() {
  const colorScheme = useColorScheme();
  const currentColorScheme = colorScheme || "light";
  const workoutStyles = createWorkoutStyles(currentColorScheme);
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

        <Text style={workoutStyles.sectionTitle}>Session HIstory</Text>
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
        snapPoints={["100%"]}
        backgroundStyle={{
          backgroundColor: Colors[currentColorScheme].background,
        }}
        enablePanDownToClose={true}
      >
        <SessionModal />
      </BottomSheetModal>
    </View>
  );
}
