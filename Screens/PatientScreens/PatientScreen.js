import { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
  Image,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Animated,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { FileSystem } from "react-native-file-access";

const PatientScreen = ({ route }) => {

  const { username, password, link } = route?.params || {};
  const API_BASE = link || "https://provision-scott-affiliate-sterling.trycloudflare.com";
  const [messagesByUser, setMessagesByUser] = useState({ 1: [], 2: [], 3: [] });
  const [userInput, setUserInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [selectedUser, setSelectedUser] = useState("1");
  const flatListRef = useRef(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  // ✅ Health check
  useEffect(() => {
    const checkServer = async () => {
      try {
        const res = await fetch(`${API_BASE}/health`);
        console.log("Health check:", await res.text());
      } catch (err) {
        console.error("API health check failed:", err);
      }
    };
    checkServer();
  }, []);

  // ✅ Add welcome message when chat opens
  useEffect(() => {
    setMessagesByUser((prev) => ({
      ...prev,
      [selectedUser]: [
        {
          id: "welcome-msg",
          text: "👋 Hello! Welcome to the chat. How can I help you today?",
          isBot: true,
        },
      ],
    }));
  }, [selectedUser]);

  // ✅ Auto scroll + fade animation
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();

    flatListRef.current?.scrollToEnd({ animated: true });
  }, [messagesByUser[selectedUser]]);

  // ✅ Send text message
  const sendMessage = async () => {
    if (!userInput.trim()) return;

    const userMessage = { id: Date.now().toString(), text: userInput, isBot: false };
    setMessagesByUser((prev) => ({
      ...prev,
      [selectedUser]: [...prev[selectedUser], userMessage],
    }));

    setUserInput("");
    setIsTyping(true);

    try {
      const formData = new FormData();
      formData.append("user_id", selectedUser);
      if (username && password) {
        formData.append("username", username);
        formData.append("password", password);
      }
      formData.append("query", userInput);

      const response = await fetch(`${API_BASE}/ask`, { method: "POST", body: formData });
      const rawText = await response.text();
      let data;
      try {
        data = JSON.parse(rawText);
      } catch {
        data = { answer: rawText };
      }

      const botMessage = {
        id: (Date.now() + 1).toString(),
        text: data.answer || "No response from server",
        isBot: true,
      };

      setMessagesByUser((prev) => ({
        ...prev,
        [selectedUser]: [...prev[selectedUser], botMessage],
      }));
    } catch (error) {
      setMessagesByUser((prev) => ({
        ...prev,
        [selectedUser]: [
          ...prev[selectedUser],
          { id: (Date.now() + 1).toString(), text: "Could not connect to server.", isBot: true },
        ],
      }));
    } finally {
      setIsTyping(false);
    }
  };

  // ✅ Send voice message
  const handleVoiceSend = async () => {
    try {
      setIsTyping(true);

      const filePath = "/storage/emulated/0/Download/recordur.wav";
      const exists = await FileSystem.exists(filePath);
      if (!exists) {
        Alert.alert("File Missing", "recordur.wav not found in Download folder");
        setIsTyping(false);
        return;
      }

      const formData = new FormData();
      formData.append("user_id", selectedUser);
      if (username && password) {
        formData.append("username", username);
        formData.append("password", password);
      }

      const audioObj = { uri: "file://" + filePath, type: "audio/wav", name: "recordur.wav" };
      formData.append("audio", audioObj);

      const response = await fetch(`${API_BASE}/ask`, { method: "POST", body: formData });
      const rawText = await response.text();
      let data;
      try {
        data = JSON.parse(rawText);
      } catch {
        data = { answer: rawText };
      }

      const botMessage = {
        id: (Date.now() + 1).toString(),
        text: data.answer || "No response from server",
        isBot: true,
      };

      setMessagesByUser((prev) => ({
        ...prev,
        [selectedUser]: [...prev[selectedUser], botMessage],
      }));
    } catch (err) {
      console.error("Voice send error:", err);
    } finally {
      setIsTyping(false);
    }
  };

  // ✅ Render messages
  const renderMessage = ({ item }) => {
    const isBot = item.isBot;
    return (
      <Animated.View style={{ opacity: fadeAnim }}>
        <View style={[styles.messageContainer, isBot ? styles.botMessage : styles.userMessage]}>
          <View style={{ flexDirection: isBot ? "row" : "row-reverse", alignItems: "flex-end" }}>
            <Image
              source={isBot ? require("../../Images/14.png") : require("../../Images/user.jpg")}
              style={isBot ? styles.botAvatar : styles.userAvatar}
            />
            <LinearGradient
              colors={isBot ? ["rgba(195, 206, 235, 0.31)", "rgba(195, 206, 235, 0.31)"] : ["#61b9ec88", "#61b9ec88"]}
              style={styles.messageBubble}
            >
              <Text style={[styles.messageText, isBot ? styles.botText : styles.userText]}>{item.text}</Text>
            </LinearGradient>
          </View>
        </View>
      </Animated.View>
    );
  };

  return (
    <LinearGradient colors={["#0f2027", "#0f2027"]} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        {/* HEADER */}
        <LinearGradient colors={["#365472ff", "#102a3aff"]} style={styles.header}>
          <Image source={require("../../Images/14.png")} style={styles.headerLogo1} />
          <Image source={require("../../Images/HeaderLogo.png")} style={styles.headerLogo} />
          <TouchableOpacity
            onPress={() =>
              Alert.alert("End Chat", "Do you want to end this chat?", [
                { text: "Cancel", style: "cancel" },
                {
                  text: "Yes",
                  onPress: () => setMessagesByUser(prev => ({ ...prev, [selectedUser]: [] })),
                },
              ])
            }
            style={{ marginLeft: "auto" }}
          >
            <Text style={styles.closeIcon}>×</Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* CHAT LIST */}
        <FlatList
          ref={flatListRef}
          data={messagesByUser[selectedUser]}
          keyExtractor={(item) => item.id}
          renderItem={renderMessage}
          contentContainerStyle={styles.messagesList}
          showsVerticalScrollIndicator={false}
        />

        {isTyping && (
          <View style={styles.typingIndicator}>
            <View style={styles.typingBubble}>
              <ActivityIndicator size="small" color="#00d4ff" />
              <Text style={styles.typingText}>Thinking...</Text>
            </View>
          </View>
        )}

        {/* INPUT AREA */}
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined}>
          <View style={styles.inputArea}>
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                value={userInput}
                onChangeText={setUserInput}
                placeholder="Ask anything..."
                placeholderTextColor="#ffffffff"
                onSubmitEditing={sendMessage}
                returnKeyType="send"
                multiline
              />
              <TouchableOpacity onPress={sendMessage} activeOpacity={0.85}>
                <Text style={styles.sendButtonText}>➤</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity onPress={handleVoiceSend} activeOpacity={0.85} style={styles.extraButton}>
              <LinearGradient colors={["#59aec5ff", "#13335aff"]} style={styles.sendButtonGradient}>
                <Image source={require("../../Images/13.png")} style={styles.extraButtonIcon} />
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default PatientScreen;

// ✅ Styles
const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginTop: 3,
    alignSelf: "center",
    width: "100%",
    borderRadius: 23,
    backgroundColor: "transparent",
    overflow: "hidden",
    elevation: 10,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  headerLogo: {
    width: 120,
    height: 70,
    resizeMode: "contain",
    alignSelf: "center",
    position: "absolute",
    left: "55%",
    transform: [{ translateX: -60 }],
  },
  headerLogo1: {
    width: 120,
    height: 40,
    resizeMode: "contain",
    alignSelf: "flex-start",
    position: "absolute",
    left: -25,
    top: 10,
  },
  closeIcon: { fontSize: 28, color: "#fff", marginLeft: "auto" },
  messagesList: { padding: 20, flexGrow: 1 },
  messageContainer: { marginVertical: 6, maxWidth: "85%" },
  botAvatar: { width: 42, height: 42, borderRadius: 20, marginRight: -5, marginLeft: -20 },
  userAvatar: { width: 34, height: 34, borderRadius: 20, marginLeft: 6, marginRight: -10 },
  messageBubble: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(153, 201, 240, 0.55)",
    shadowColor: "#00d4ff",
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 2 },
  },
  userMessage: { alignSelf: "flex-end" },
  botMessage: { alignSelf: "flex-start" },
  messageText: { fontSize: 14, lineHeight: 22, fontWeight: "500" },
  userText: { color: "#cfe2ecff", textShadowOffset: { width: 0, height: 0 }, textShadowRadius: 6 },
  botText: { color: "#cfe2ecff", textShadowOffset: { width: 0, height: 0 }, textShadowRadius: 6 },
  typingIndicator: { paddingHorizontal: 20, paddingVertical: 8 },
  typingBubble: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.08)",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
    alignSelf: "flex-start",
  },
  typingText: { color: "#cfd8e3", marginLeft: 8, fontSize: 13, fontStyle: "italic" },
  inputArea: { flexDirection: "row", alignItems: "center", paddingHorizontal: 10, paddingBottom: 10 },
  inputContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 30,
    paddingHorizontal: 16,
    paddingVertical: 2,
    flex: 1,
    marginRight: 10,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },
  input: { flex: 1, color: "#fff", fontSize: 14, fontWeight: "500", maxHeight: 100 },
  sendButtonGradient: { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center", elevation: 6 },
  sendButtonText: { color: "#fff", fontSize: 20, fontWeight: "700", transform: [{ rotate: "-45deg" }], top: -8 },
  extraButton: { marginRight: -5 },
  extraButtonIcon: { width: 22, height: 22, resizeMode: "contain", tintColor: "#fff" },
});
