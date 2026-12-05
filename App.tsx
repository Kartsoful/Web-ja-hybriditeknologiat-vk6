import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import BarcodeReader from "./components/BarcodeReader";
import { useEffect, useState } from "react";
import * as Camera from "expo-camera";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  const [permission, requestPermission] = Camera.useCameraPermissions();
  const [facing, setFacing] = useState<"front" | "back">("back");

  useEffect(() => {
    if (!permission) {
      requestCameraPermission();
    }
    console.log("Camera permission status:", permission?.status);
  }, []);

  const requestCameraPermission = async (): Promise<void> => {
    try {
      const { status } = await requestPermission();
      console.log("Camera permission status:", status);
      if (status !== "granted") {
        alert("Camera permission is required to use this feature.");
        return;
      }
    } catch (error) {
      console.error("Error requesting camera permission:", error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {!permission || !permission.granted ? (
        <Text>Requesting camera permission...</Text>
      ) : (
        <View style={styles.cameraContainer}>
          <BarcodeReader facing={facing} />
        </View>
      )}
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  cameraContainer: {
    flex: 1,
    width: "100%",
  },
});
