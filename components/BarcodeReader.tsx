import { StyleSheet, View, Text, Button } from "react-native";
import { CameraView } from "expo-camera";
import { useState } from "react";

interface AppProps {
  facing?: "front" | "back";
}

export default function App({ facing }: AppProps) {
  const [scannedData, setScannedData] = useState<string | null>(
    "Start scanning",
  );

  const handleBarcodeScanned = (e: any) => {
    setScannedData("Barcode:" + e.data.toString());
  }

  return (
    <View style={styles.container}>
      <CameraView
        barcodeScannerSettings={{
          barcodeTypes: ["ean13", "ean8", "qr"],
        }}
        style={styles.camera}
        facing={facing}
        onBarcodeScanned={handleBarcodeScanned}
      />

      <View style={styles.scannerContainer}>
        <Text style={styles.scannedData}>{scannedData}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
  },
  camera: {
    flex: 1,
    width: "100%",
  },
  scannerContainer: {
    width: "88%",
    position: "absolute",
    bottom: 68,
    alignSelf: "center",
    padding: 16,
    borderRadius: 20,
    backgroundColor: "rgba(0, 0, 0, 0.75)",
  },
  title: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
  },
  scannedData: {
    marginTop: 6,
    marginBottom: 12,
    color: "#fff",
    fontSize: 18,
    textAlign: "center",
  },
  button: {
    width: "35%",
    alignSelf: "center",
  },
});
