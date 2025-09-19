import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Alert,
} from "react-native";
import Clipboard from "@react-native-clipboard/clipboard";
import Ionicons from "react-native-vector-icons/Ionicons";

export default function OTPVerificationScreen({ navigation }) {
  const [emailOTP, setEmailOTP] = useState(["", "", "", ""]);
  const [mobileOTP, setMobileOTP] = useState(["", "", "", ""]);
  const [savedEmail, setSavedEmail] = useState("");
  const [modalVisible, setModalVisible] = useState(false);

  const emailRefs = useRef([]);
  const mobileRefs = useRef([]);

  useEffect(() => {
    setSavedEmail("user@example.com");
  }, []);

  const handleOTPChange = (text, index, type) => {
    const newOTP = type === "email" ? [...emailOTP] : [...mobileOTP];
    newOTP[index] = text;
    type === "email" ? setEmailOTP(newOTP) : setMobileOTP(newOTP);

    if (text && index < 3) {
      if (type === "email") emailRefs.current[index + 1].focus();
      else mobileRefs.current[index + 1].focus();
    }
    if (!text && index > 0) {
      if (type === "email") emailRefs.current[index - 1].focus();
      else mobileRefs.current[index - 1].focus();
    }
  };

  const renderOTPInputs = (otpArray, type, refs) =>
    otpArray.map((value, index) => (
      <TextInput
        key={index}
        ref={(el) => (refs.current[index] = el)}
        style={styles.otpInput}
        keyboardType="numeric"
        maxLength={1}
        value={value}
        onChangeText={(text) => handleOTPChange(text, index, type)}
      />
    ));

  const onVerify = () => {
    const emailCode = emailOTP.join("");
    const mobileCode = mobileOTP.join("");

    if (emailCode === "1234" && mobileCode === "1234") {
      setModalVisible(true);
    } else {
      Alert.alert("Error", "Invalid OTP. Please try again.");
    }
  };

  const savePassword = async () => {
    const password = "1234";
    try {
      Clipboard.setString(password);
      Alert.alert("Success", "Password copied to clipboard!");
      setModalVisible(false);
      navigation.navigate("CNICDetails");
    } catch (error) {
      Alert.alert("Error", "Failed to copy password");
    }
  };

  return (
    <View style={styles.container}>
      {/* Back Button */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
        activeOpacity={0.7}
      >
        <Ionicons name="chevron-back" size={26} color="#fff" />
      </TouchableOpacity>

      {/* Centered Content */}
      <View style={styles.centerContent}>
        {/* Email OTP */}
        <View style={styles.section}>
          <Text style={styles.title}>Email OTP</Text>
          <Text style={styles.subtitle}>
            Please check your email, we have sent you the code at{" "}
            <Text style={{ fontWeight: "bold" }}>
              {savedEmail || "your email"}
            </Text>
          </Text>
          <View style={styles.otpContainer}>
            {renderOTPInputs(emailOTP, "email", emailRefs)}
          </View>
        </View>

        {/* Mobile OTP */}
        <View style={[styles.section, { marginTop: 30 }]}>
          <Text style={styles.title}>Mobile OTP</Text>
          <Text style={styles.subtitle}>
            Please check your mobile, we have sent you the code at{" "}
            <Text style={{ fontWeight: "bold" }}>+(92300-0000-000)</Text>
          </Text>
          <View style={styles.otpContainer}>
            {renderOTPInputs(mobileOTP, "mobile", mobileRefs)}
          </View>
        </View>

        {/* Verify Button */}
        <TouchableOpacity style={styles.verifyButton} onPress={onVerify}>
          <Text style={styles.verifyButtonText}>Verify</Text>
        </TouchableOpacity>
      </View>

      {/* Success Modal */}
      <Modal
        transparent={true}
        visible={modalVisible}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.congratsText}>🎉 Congratulations! 🎉</Text>
            <Text style={styles.detailText}>Email: {savedEmail || "N/A"}</Text>
            <Text style={styles.detailText}>Password: 1234</Text>
            <TouchableOpacity style={styles.saveButton} onPress={savePassword}>
              <Text style={styles.saveButtonText}>Save Password</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  backButton: {
    position: "absolute",
    top: 50,
    left: 20,
    zIndex: 999,
    backgroundColor: "rgba(0,0,0,0.6)",
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },

  centerContent: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
  },

  section: {},
  title: { fontSize: 18, fontWeight: "600", marginBottom: 5 },
  subtitle: { fontSize: 13, color: "#555", marginBottom: 10 },
  otpContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  otpInput: {
    width: 45,
    height: 50,
    borderWidth: 1,
    borderColor: "#888",
    borderRadius: 5,
    textAlign: "center",
    fontSize: 20,
  },
  verifyButton: {
    backgroundColor: "#007BFF",
    height: 50,
    borderRadius: 5,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 40,
  },
  verifyButtonText: { color: "white", fontSize: 18, fontWeight: "600" },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#28a745",
    width: "80%",
    alignItems: "center",
  },
  congratsText: { fontSize: 20, fontWeight: "bold", color: "#28a745" },
  detailText: { fontSize: 16, marginTop: 10 },
  saveButton: {
    backgroundColor: "#28a745",
    padding: 10,
    borderRadius: 5,
    marginTop: 20,
    width: "100%",
    alignItems: "center",
  },
  saveButtonText: { color: "#fff", fontWeight: "bold" },
});
