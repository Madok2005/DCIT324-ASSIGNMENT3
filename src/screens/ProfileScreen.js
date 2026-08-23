import React from "react";
import { View, Text, StyleSheet, SafeAreaView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import colors from "../theme/colors";

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Ionicons name="person-circle-outline" size={80} color={colors.navy} />
      <Text style={styles.name}>Guest User</Text>
      <Text style={styles.email}>guest@shopease.com</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.background,
  },
  name: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.textDark,
    marginTop: 10,
  },
  email: {
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 4,
  },
});
