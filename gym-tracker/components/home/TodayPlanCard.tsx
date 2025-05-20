import { View, Text, StyleSheet, Pressable } from "react-native";
import { useThemeColor } from "@/components/Themed";

export default function TodayPlanCard() {
  const cardColor = useThemeColor({}, "card");
  const subtitleColor = useThemeColor({}, "subtitle");
  const buttonColor = useThemeColor({}, "tint");
  const buttonTextColor = useThemeColor({}, "buttonText");
  const textColor = useThemeColor({}, "text");

  return (
    <View style={[styles.card, { backgroundColor: cardColor }]}>
      <View style={styles.row}>
        <Text style={{ color: textColor }}>Upper Body Strength</Text>
        <Pressable style={[styles.button, { backgroundColor: buttonColor }]}>
          <Text style={[styles.buttonText, { color: buttonTextColor }]}>
            Start
          </Text>
        </Pressable>
      </View>
      <Text style={[styles.subtitle, { color: subtitleColor }]}>
        5 exercises • 45 minutes • Due today
      </Text>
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
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontWeight: "600",
    fontSize: 16,
  },
  subtitle: {
    marginTop: 8,
  },
  button: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  buttonText: {
    fontWeight: "600",
  },
});
