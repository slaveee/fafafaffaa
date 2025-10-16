import {
  Button,
  Modal,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedView } from "@/components/themed-view";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useState } from "react";

import { CameraType, CameraView, useCameraPermissions } from "expo-camera";
import { Text } from "react-native";

import * as Haptics from "expo-haptics"
import { useNavigation } from "expo-router";
import { useDispatch } from "react-redux";

export default function TabTwoScreen() {
  const [facing, setFacing] = useState<CameraType>("back");
  const [permission, requestPermission] = useCameraPermissions();
  const [scannedValue, setScannedValue] = useState<string | null>(null); // Add state
  const [torchMode, setTorchMode] = useState(false)

  const navigation = useNavigation()
  const dispatch = useDispatch()

  if (!permission) {
    // Camera permissions are still loading.
    return <View />;
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <View style={styles.container}>
        <Text style={styles.message}>
          We need your permission to show the camera
        </Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
    );
  }

  function toggleCameraFacing() {
    // setFacing((current) => (current === "back" ? "front" : "back"));
    setTorchMode(prev => !prev)
  }



  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#D0D0D0", dark: "#353636" }}
      headerImage={
        <IconSymbol
          size={310}
          color="#808080"
          name="chevron.left.forwardslash.chevron.right"
          style={styles.headerImage}
        />
      }
    >
      {!scannedValue && <CameraView
        enableTorch={torchMode}
        facing={facing}
        style={styles.camera}
        onBarcodeScanned={(value) => {
          if (value.data) {
            
            setScannedValue(value.data);

            dispatch
            if (navigation.canGoBack()) {
              navigation.goBack()

            }
          }

          // Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

        }}
        barcodeScannerSettings={{
          barcodeTypes: ["qr"],
        }}
      />}
      <Modal
        visible={!!scannedValue}
        transparent
        animationType="slide"
        onRequestClose={() => setScannedValue(null)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalText}>QR Detected:</Text>
            <Text style={styles.modalValue}>{scannedValue}</Text>
            <Button title="Close" onPress={() => setScannedValue(null)} />
          </View>
        </View>
      </Modal>
      <ThemedView style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={toggleCameraFacing}>
          <Text style={styles.text}>Flash</Text>
        </TouchableOpacity>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: "#808080",
    bottom: -90,
    left: -35,
    position: "absolute",
  },
  titleContainer: {
    flexDirection: "row",
    gap: 8,
  },
  container: {
    flex: 1,
    justifyContent: "center",
  },
  message: {
    textAlign: "center",
    paddingBottom: 10,
  },
  camera: {
    height: 400,
  },
  buttonContainer: {
    position: "absolute",
    bottom: 64,
    flexDirection: "row",
    backgroundColor: "transparent",
    width: "100%",
    paddingHorizontal: 64,
  },
  button: {
    flex: 1,
    alignItems: "center",
  },
  text: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContent: {
    backgroundColor: "white",
    padding: 24,
    borderRadius: 12,
    alignItems: "center",
    minWidth: 250,
  },
  modalText: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  modalValue: {
    fontSize: 16,
    marginBottom: 16,
    textAlign: "center",
  },
});