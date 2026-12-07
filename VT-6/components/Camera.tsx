import { CameraView, useCameraPermissions } from "expo-camera";
import { Button, Text, View, StyleSheet } from "react-native";

type Props = { onScanned: (data: string) => void; scanning: boolean };

export default function BarcodeScanner({ onScanned, scanning }: Props) {
  const [permission, requestPermission] = useCameraPermissions();

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.permission}>
        <Text style={styles.message}>We need your permission to show the camera</Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
    );
  }

  return (
    <CameraView
      style={{ flex: 1 }}
      barcodeScannerSettings={{ barcodeTypes: ["ean13", "ean8"] }}
      onBarcodeScanned={scanning ? ({ data }) => onScanned(data) : undefined}
    />
  );
}

const styles = StyleSheet.create({
  permission: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  message: {
    textAlign: "center",
  },
});
