import { Button, StyleSheet, Text, View } from "react-native";
import { useState } from "react";
import BarcodeScanner from "./components/Camera";

export function App() {
  const [code, setCode] = useState<string | null>(null);

  return (
    <View style={styles.container}>
      <BarcodeScanner onScanned={setCode} scanning={code === null} />

      {code !== null && (
        <View style={styles.overlay}>
          <Text style={styles.text}> Barcode: {code} </Text>
          <Button title="Scan again" onPress={() => setCode(null)} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  overlay: {
    position: "absolute",
    bottom: 40,
    alignSelf: "center",
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
    gap: 8,
  },
  text: {
    color: "#fff",
    fontSize: 16,
  },
});
