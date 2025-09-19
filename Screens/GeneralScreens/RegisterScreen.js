import React, { useState, useEffect } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
  Modal,
  Pressable,
  Platform,
  Alert,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function RegisterScreen({ navigation, route }) {
  const params = route?.params || {};
  const [name, setName] = useState(params.name || "");
  const [fatherHusband, setFatherHusband] = useState("");
  const [gender, setGender] = useState("");
  const [dob, setDob] = useState(null);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState(params.phone || "");
  const [password, setPassword] = useState("");
  const [showDOB, setShowDOB] = useState(false);
  const [genderOpen, setGenderOpen] = useState(false);

  useEffect(() => {
    if (params?.name) setName(params.name);
    if (params?.phone) setPhone(params.phone);

    navigation.setOptions({
      title: params?.role ? `Register (${params.role})` : "Register",
    });
  }, [params, navigation]);

  const handleDOBChange = (e, date) => {
    if (Platform.OS === "android") setShowDOB(false);
    if (date instanceof Date && !isNaN(date.getTime())) {
      setDob(date);
    }
  };

  const formatDOB = (d) => {
    if (d instanceof Date && !isNaN(d.getTime())) {
      return d.toLocaleDateString();
    }
    return "";
  };

  const handleRegister = async () => {
    if (!name || !fatherHusband || !gender || !dob || !email || !phone || !password) {
      Alert.alert("Error", "Please fill all fields before registering.");
      return;
    }

    const payload = {
      name,
      fatherHusband,
      gender,
      dob: dob.toISOString(),
      email,
      phone,
      password,
      ...params,
    };

    try {
      await AsyncStorage.setItem("userData", JSON.stringify(payload));
      await AsyncStorage.setItem("userEmail", email);
await AsyncStorage.setItem("userPassword", password);

      Alert.alert("Success", "Registration data saved successfully!");
      console.log("Register Data:", payload);
      // Optionally navigate to another screen after save
      // navigation.navigate("Dashboard");
       navigation.navigate("OTPScreen", payload);
    } catch (error) {
      console.error("Error saving data:", error);
      Alert.alert("Error", "Failed to save data.");
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        {Object.keys(params).length > 0 && (
          <View style={styles.paramBox}>
            <Text style={styles.paramTitle}>Previous Screen Data:</Text>
            {Object.entries(params).map(([key, value]) => (
              <Text key={key} style={styles.paramText}>
                {key}: {String(value)}
              </Text>
            ))}
          </View>
        )}

        <TextInput
          style={styles.input}
          placeholder="Name"
          placeholderTextColor="#9CA3AF"
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={styles.input}
          placeholder="Father / Husband Name"
          placeholderTextColor="#9CA3AF"
          value={fatherHusband}
          onChangeText={setFatherHusband}
        />

        <Pressable style={styles.input} onPress={() => setGenderOpen(true)}>
          <Text
            style={[
              styles.inputText,
              gender ? styles.inputTextValue : styles.inputTextPlaceholder,
            ]}
          >
            {gender || "Gender"}
          </Text>
        </Pressable>

        <Pressable
          style={[styles.input, styles.row]}
          onPress={() => setShowDOB(true)}
        >
          <Text
            style={[
              styles.inputText,
              dob ? styles.inputTextValue : styles.inputTextPlaceholder,
            ]}
          >
            {formatDOB(dob) || "Date of Birth"}
          </Text>
          <Text style={styles.calendarIcon}>📅</Text>
        </Pressable>
        {showDOB && (
          <DateTimePicker
            value={dob ?? new Date(1995, 0, 1)}
            mode="date"
            display={Platform.OS === "ios" ? "spinner" : "default"}
            onChange={handleDOBChange}
            maximumDate={new Date()}
          />
        )}

        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#9CA3AF"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <TextInput
          style={styles.input}
          placeholder="Mobile Number"
          placeholderTextColor="#9CA3AF"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#9CA3AF"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.cta} onPress={handleRegister}>
          <Text style={styles.ctaText}>Register</Text>
        </TouchableOpacity>
      </ScrollView>

      <Modal visible={genderOpen} transparent animationType="slide">
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setGenderOpen(false)}
        >
          <View />
        </Pressable>
        <View style={styles.modalSheet}>
          {["Male", "Female", "Other"].map((g) => (
            <Pressable
              key={g}
              style={styles.modalItem}
              onPress={() => {
                setGender(g);
                setGenderOpen(false);
              }}
            >
              <Text style={styles.modalItemText}>{g}</Text>
            </Pressable>
          ))}
          <Pressable
            style={[styles.modalItem, styles.modalCancel]}
            onPress={() => setGenderOpen(false)}
          >
            <Text style={[styles.modalItemText, { color: "#111827" }]}>
              Cancel
            </Text>
          </Pressable>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F9FAFB" },
  content: { padding: 16, paddingTop: 8 },
  paramBox: {
    padding: 12,
    backgroundColor: "#E5E7EB",
    borderRadius: 8,
    marginBottom: 12,
  },
  paramTitle: { fontSize: 16, fontWeight: "600", marginBottom: 4 },
  paramText: { fontSize: 14, color: "#374151" },
  input: {
    height: 50,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "rgba(255,255,255,0.96)",
    paddingHorizontal: 14,
    marginBottom: 12,
    justifyContent: "center",
  },
  row: { flexDirection: "row", alignItems: "center" },
  inputText: { fontSize: 16 },
  inputTextPlaceholder: { color: "#9CA3AF" },
  inputTextValue: { color: "#111827" },
  calendarIcon: { marginLeft: "auto", fontSize: 18 },
  cta: {
    height: 52,
    borderRadius: 12,
    backgroundColor: "#007AFF",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },
  ctaText: { color: "#FFFFFF", fontSize: 16, fontWeight: "600" },
  modalBackdrop: { flex: 1, backgroundColor: "rgba(0,0,0,0.35)" },
  modalSheet: {
    backgroundColor: "#FFFFFF",
    paddingBottom: 24,
    paddingTop: 8,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  modalItem: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#E5E7EB",
  },
  modalItemText: { fontSize: 16, color: "#111827" },
  modalCancel: { alignItems: "center", borderBottomWidth: 0, marginTop: 4 },
});
