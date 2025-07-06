import { StyleSheet, ScrollView } from "react-native";
import { Text, View } from "@/components/Themed";
import TodayPlanCard from "@/components/home/TodayPlanCard";
import WeeklyProgressCard from "@/components/home/WeeklyProgressCard";

export default function HomeScreen() {
  return (
    <ScrollView style={{ padding: 16 }}>
      <Text style={styles.title}>Dashboard</Text>
      <TodayPlanCard />
      <Text style={styles.title}>Weekly Progress</Text>
      <WeeklyProgressCard />
      {/* Other content below */}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
  },
});
