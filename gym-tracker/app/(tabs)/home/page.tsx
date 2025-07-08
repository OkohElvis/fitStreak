import { StyleSheet, ScrollView } from "react-native";
import { Text, View } from "@/components/Themed";
import TodayPlanCard from "@/components/home/TodayPlanCard";
import WeeklyProgressCard from "@/components/home/WeeklyProgressCard";
import { useColorScheme } from "@/components/useColorScheme";
import Colors from "@/constants/Colors";

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const currentColorScheme = colorScheme || "light";

  const styles = createHomeStyles(currentColorScheme);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>
      <Text style={styles.subtitle}>Welcome to your fitness journey</Text>
      <TodayPlanCard />
      <Text style={styles.title}>Weekly Progress</Text>
      <Text style={styles.subtitle}>Track your achievements</Text>
      <WeeklyProgressCard />
      {/* Other content below */}
    </ScrollView>
  );
}

const createHomeStyles = (colorScheme: "light" | "dark") => {
  const colors = Colors[colorScheme];

  return StyleSheet.create({
    container: {
      flex: 1,
      padding: 16,
      backgroundColor: colors.background,
    },
    title: {
      fontSize: 20,
      fontWeight: "bold",
      color: colors.text,
      marginBottom: 8,
    },
    subtitle: {
      fontSize: 14,
      color: colors.subtitle,
      marginBottom: 16,
    },
  });
};
