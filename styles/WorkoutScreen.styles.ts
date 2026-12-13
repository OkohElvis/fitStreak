import { StyleSheet } from "react-native";
import Colors from "@/constants/Colors";

export const createWorkoutStyles = (colorScheme: 'light' | 'dark') => {
  const colors = Colors[colorScheme];
  
  return StyleSheet.create({
    container: {
      flex: 1,
      padding: 16,
    },
    title: {
      fontSize: 20,
      fontWeight: "bold",
      marginBottom: 16,
      textAlign: "left",
      color: colors.text,
    },

    button: {
      paddingVertical: 16,
      paddingHorizontal: 32,
      borderRadius: 8,
      backgroundColor: colors.tint,
      alignItems: "center",
      justifyContent: "center",
      minWidth: 200,
    },
    buttonText: {
      color: colors.buttonText,
      fontSize: 16,
      fontWeight: "600",
    },

    sectionTitle: {
      color: colors.text,
      fontSize: 18,
      fontWeight: "bold",
      marginBottom: 8,
      marginTop: 24,
    },

    row: {
      flexDirection: "row",
      justifyContent: "space-between",
      gap: 12,
      marginTop: 8,
    },
    card: {
      flex: 1,
      backgroundColor: colors.card,
      padding: 30,
      borderRadius: 8,
      alignItems: "center",
    },
    cardText: {
      color: colors.text,
      fontSize: 15,
      fontWeight: "bold",
    },
    sheetContent: {
      flex: 1,
      padding: 20,
      backgroundColor: colors.background,
    },
    sheetTitle: {
      fontSize: 18,
      color: colors.text,
      marginBottom: 12,
    },
  });
}; 