import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

const VerificationScreen = ({ navigation }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [link, setLink] = useState(""); // ✅ new state for link

  const handleVerify = () => {
    if (username && password && link) {
      // ✅ Navigate only if all fields are filled
      navigation.navigate("PatientScreen", { username, password, link });
    }
  };

  // ✅ Check if all fields are filled
  const isDisabled = !username || !password || !link;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Verification</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter Username"
        value={username}
        onChangeText={setUsername}
      />

      <TextInput
        style={[styles.input, { color: "#000" }]}
        placeholder="Enter Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      {/* ✅ New Link Input Field */}
      <TextInput
        style={styles.input}
        placeholder="Enter Link"
        value={link}
        onChangeText={setLink}
      />

      <TouchableOpacity
        style={[styles.button, isDisabled && styles.buttonDisabled]} // ✅ disabled style
        onPress={handleVerify}
        disabled={isDisabled} // ✅ disable button
      >
        <Text style={styles.buttonText}>Verify</Text>
      </TouchableOpacity>
    </View>
  );
};

export default VerificationScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f5f9ff",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 40,
    color: "#0e5680",
  },
  input: {
    borderWidth: 1,
    borderColor: "#000000ff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
    backgroundColor: "#ffffffff",
  },
  button: {
    backgroundColor: "#0e5680",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonDisabled: {
    backgroundColor: "#999", // ✅ greyed out when disabled
  },
  buttonText: {
    color: "#eee9e9ff",
    fontSize: 18,
    fontWeight: "600",
  },
});
