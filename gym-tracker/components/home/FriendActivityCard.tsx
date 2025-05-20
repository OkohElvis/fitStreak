import { View, Text, StyleSheet } from "react-native";
import FriendActivityItem from "@/components/home/FriendActivityItem";

const mockData = [
  {
    id: "1",
    name: "Sarah",
    activity: "completed a 5K run",
    time: "10m ago",
    note: "New personal record!",
  },
  {
    id: "2",
    name: "Mike",
    activity: "finished HIIT workout",
    time: "1h ago",
    note: "7 day streak! 🔥",
  },
];

export default function FriendActivity() {
  return (
    <View style={styles.container}>
      {mockData.map((item) => (
        <FriendActivityItem key={item.id} {...item} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
  },
  heading: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },
});
