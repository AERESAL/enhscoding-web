import { Slot } from "expo-router";
import { View, StyleSheet } from "react-native";

import Navbar from "../components/Navbar";
import FooterDefault from "../components/Footer";

export default function RootLayout() {
  return (
    <View style={styles.container}>
      <Navbar />
      <View style={styles.content}>
        <Slot />
      </View>
      <FooterDefault />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  content: {
    flex: 1,
  },
});
