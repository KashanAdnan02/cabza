import { StyleSheet, View } from "react-native";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

export default function RegisterScreen() {
  return (
    <ThemedView style={styles.container}>
      <View>
        <ThemedText type="title">Create your Cabza account</ThemedText>
        <ThemedText style={styles.subtitle}>
          Registration flow coming soon.
        </ThemedText>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 72,
  },
  subtitle: {
    marginTop: 8,
    fontSize: 14,
  },
});

