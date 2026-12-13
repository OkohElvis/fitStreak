import { View, Text, StyleSheet } from "react-native";
import { useThemeColor } from "@/components/Themed";

export default function WeeklyProgress({ completed = 4, total = 5 }) {
  const cardColor = useThemeColor({}, "card");
  const subtitleColor = useThemeColor({}, "subtitle");
  const progressBarBgColor = useThemeColor({}, "progressBarBackground");
  const progressBarFillColor = useThemeColor({}, "tint");
  const textColor = useThemeColor({}, "text");

  const percentage = (completed / total) * 100;

  return (
    <View style={[styles.card, { backgroundColor: cardColor }]}>
      <Text style={(styles.title, { color: textColor })}>
        Workouts This Week
      </Text>
      <Text style={[styles.subtitle, { color: subtitleColor }]}>
        {completed}/{total} workouts
      </Text>
      <View
        style={[
          styles.progressBarBackground,
          { backgroundColor: progressBarBgColor },
        ]}
      >
        <View
          style={[
            styles.progressBarFill,
            { width: `${percentage}%`, backgroundColor: progressBarFillColor },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 12,
    marginVertical: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  title: {
    fontWeight: "600",
    fontSize: 16,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    marginBottom: 8,
  },
  progressBarBackground: {
    height: 8,
    borderRadius: 4,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
  },
});
