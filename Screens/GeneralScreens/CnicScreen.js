import React, { useState } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  Alert,
  PermissionsAndroid,
  Platform,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { launchCamera, launchImageLibrary } from "react-native-image-picker";

export default function CNICDetailsScreen({ navigation }) {
  const [cnicFront, setCnicFront] = useState("");
  const [cnicBack, setCnicBack] = useState("");
  const [issueDate, setIssueDate] = useState("");
  const [expiryDate, setExpiryDate] = useState("");

  // Request camera and storage permissions on Android
  const requestPermissions = async () => {
    if (Platform.OS !== "android") return true;

    try {
      const granted = await PermissionsAndroid.requestMultiple([
        PermissionsAndroid.PERMISSIONS.CAMERA,
        PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
      ]);
      const cameraGranted =
        granted["android.permission.CAMERA"] === PermissionsAndroid.RESULTS.GRANTED;
      const storageGranted =
        granted["android.permission.READ_EXTERNAL_STORAGE"] === PermissionsAndroid.RESULTS.GRANTED;

      if (cameraGranted && storageGranted) {
        return true;
      } else {
        Alert.alert(
          "Permissions Required",
          "Camera and Storage permissions are required to upload images."
        );
        return false;
      }
    } catch (err) {
      console.warn(err);
      return false;
    }
  };

  // Open camera or gallery and set image URI to value setter
  const handleImagePick = async (setValue) => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    Alert.alert(
      "Upload Image",
      "Choose an option",
      [
        {
          text: "Camera",
          onPress: () => {
            launchCamera({ mediaType: "photo" }, (response) => {
              if (response.didCancel) {
                console.log("User cancelled camera");
              } else if (response.errorCode) {
                console.log("Camera error: ", response.errorMessage);
              } else {
                setValue(response.assets[0].uri);
              }
            });
          },
        },
        {
          text: "Gallery",
          onPress: () => {
            launchImageLibrary({ mediaType: "photo" }, (response) => {
              if (response.didCancel) {
                console.log("User cancelled image picker");
              } else if (response.errorCode) {
                console.log("Image picker error: ", response.errorMessage);
              } else {
                setValue(response.assets[0].uri);
              }
            });
          },
        },
        { text: "Cancel", style: "cancel" },
      ],
      { cancelable: true }
    );
  };

  const onNext = () => {
    if (!cnicFront || !cnicBack || !issueDate || !expiryDate) {
      alert("Please fill all fields");
      return;
    }
    console.log({ cnicFront, cnicBack, issueDate, expiryDate });
    // navigation.navigate("NextScreen");
  };

  const renderUploadField = (value, setValue, placeholder) => (
    <View style={styles.uploadContainer}>
      <TextInput
        style={styles.uploadInputField}
        placeholder={placeholder}
        placeholderTextColor="#999"
        value={value}
        editable={false} // user can't type here, only pick image
      />
      <TouchableOpacity
        style={styles.cameraButton}
        onPress={() => handleImagePick(setValue)}
      >
        <Ionicons name="camera" size={24} color="#007AFF" />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      {renderUploadField(cnicFront, setCnicFront, "CNIC Front Image")}
      {renderUploadField(cnicBack, setCnicBack, "CNIC Back Image")}

      <TextInput
        style={styles.inputField}
        placeholder="Issue Date"
        placeholderTextColor="#999"
        value={issueDate}
        onChangeText={setIssueDate}
      />
      <TextInput
        style={styles.inputField}
        placeholder="Expiry Date"
        placeholderTextColor="#999"
        value={expiryDate}
        onChangeText={setExpiryDate}
      />

      <TouchableOpacity style={styles.nextButton} onPress={onNext}>
        <Text style={styles.nextButtonText}>Next</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 30,
    backgroundColor: "#fff",
  },
  uploadContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 25,
    marginBottom: 15,
    paddingHorizontal: 15,
    backgroundColor: "#f9f9f9",
    height: 50,
  },
  uploadInputField: {
    flex: 1,
    fontSize: 16,
    color: "#222",
    paddingVertical: 0,
    paddingHorizontal: 0,
    marginRight: 10,
    flexShrink: 1,
  },
  cameraButton: {
    paddingLeft: 5,
  },
  inputField: {
    height: 50,
    fontSize: 16,
    color: "#222",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
  },
  nextButton: {
    marginTop: 10,
    height: 50,
    backgroundColor: "#007AFF",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  nextButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
});


