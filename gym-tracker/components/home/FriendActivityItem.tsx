import { View, Text, StyleSheet, Pressable } from "react-native";
import { useThemeColor } from "@/components/Themed";

type FriendActivityItemProps = {
  name: string;
  activity: string;
  time: string;
  note?: string;
};

export default function FriendActivityItem({
  name,
  activity,
  time,
  note,
}: FriendActivityItemProps) {
  const cardColor = useThemeColor({}, "card");
  const textColor = useThemeColor({}, "text");
  const subtitleColor = useThemeColor({}, "subtitle");
  const noteBgColor = useThemeColor({}, "noteBackground");
  const actionTextColor = useThemeColor({}, "actionText");

  return (
    <View style={[styles.card, { backgroundColor: cardColor }]}>
      <Text style={[styles.header, { color: textColor }]}>
        <Text style={[styles.name, { color: textColor }]}>{name}</Text>{" "}
        {activity}
      </Text>
      <Text style={[styles.time, { color: subtitleColor }]}>{time}</Text>
      {note && (
        <View style={[styles.note, { backgroundColor: noteBgColor }]}>
          <Text style={{ color: textColor }}>{note}</Text>
        </View>
      )}
      <View style={styles.actions}>
        <Pressable>
          <Text style={[styles.action, { color: actionTextColor }]}>
            ♡ Like
          </Text>
        </Pressable>
        <Pressable>
          <Text style={[styles.action, { color: actionTextColor }]}>
            💬 Comment
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  header: {
    fontSize: 15,
    marginBottom: 4,
  },
  name: {
    fontWeight: "600",
  },
  time: {
    fontSize: 12,
    marginBottom: 8,
  },
  note: {
    padding: 8,
    borderRadius: 8,
    marginBottom: 8,
  },
  actions: {
    flexDirection: "row",
    gap: 12,
  },
  action: {
    fontSize: 13,
  },
});
