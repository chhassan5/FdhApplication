import React, { useState, useRef, useEffect } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  ImageBackground,
  ScrollView,
  Alert,
  Pressable,
  Animated,
  Easing,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { BlurView } from "@react-native-community/blur";

function GlassButton({ label, onPress, disabled, style }) {
  const scale = useRef(new Animated.Value(1)).current;
  const sheen = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(sheen, {
          toValue: 1,
          duration: 1800,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(sheen, {
          toValue: 0,
          duration: 0,
          useNativeDriver: true,
        }),
        Animated.delay(900),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [sheen]);

  const onPressIn = () => {
    Animated.spring(scale, {
      toValue: 0.98,
      useNativeDriver: true,
      speed: 50,
      bounciness: 0,
    }).start();
  };

  const onPressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 30,
      bounciness: 6,
    }).start();
  };

  const sheenTranslate = sheen.interpolate({
    inputRange: [0, 1],
    outputRange: [-200, 200],
  });

  return (
    <LinearGradient
      colors={["#ffffff", "#eef3ff", "#f7f9fc", "#ffffff"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[glassButtonStyles.glassBorder, style, disabled && { opacity: 0.6 }]}
    >
      <Pressable
        onPress={onPress}
        disabled={disabled}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        android_ripple={{ color: "rgba(0,0,0,0.04)" }}
        style={{ borderRadius: 16, overflow: "hidden" }}
      >
        <Animated.View style={[glassButtonStyles.glassInner, { transform: [{ scale }] }]}>
          <BlurView
            style={StyleSheet.absoluteFill}
            blurType="light"
            blurAmount={24}
            reducedTransparencyFallbackColor={"rgba(255,255,255,0.14)"}
          />
          <View style={[glassButtonStyles.tint, { backgroundColor: "rgba(255,255,255,0.85)" }]} />
          <LinearGradient
            pointerEvents="none"
            colors={["rgba(255,255,255,0.3)", "rgba(255,255,255,0)"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={glassButtonStyles.topGlare}
          />
          <Animated.View
            pointerEvents="none"
            style={[
              glassButtonStyles.sheen,
              { opacity: 0.2, transform: [{ translateX: sheenTranslate }, { rotate: "25deg" }] },
            ]}
          >
            <LinearGradient
              colors={["rgba(255,255,255,0)", "rgba(255,255,255,0.38)", "rgba(255,255,255,0)"]}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
              style={{ flex: 1 }}
            />
          </Animated.View>
          <Text style={glassButtonStyles.glassLabel}>{label}</Text>
        </Animated.View>
      </Pressable>
    </LinearGradient>
  );
}

export default function LogInScreen({ navigation, route }) {
  // Get selectedRole from route.params if exists, else default to "Doctor"
  const selectedRole = route?.params?.selectedRole || "Doctor";

  const [fdhId, setFdhId] = useState("");
  const [password, setPassword] = useState("");
  const canSubmit = fdhId.trim().length > 0 && password.trim().length > 0;

 const handleSignIn = () => {
  if (!canSubmit) {
    Alert.alert("Error", "Please fill in both fields.");
    return;
  }

 if (fdhId.trim() === "abc" && password.trim() === "123") {
  if (selectedRole === "Admin") {
    Alert.alert("Login Successful", "Welcome Admin!");
    navigation.replace("AdminDashboard"); // replace use karna better hai
  } else {
    Alert.alert("Login Successful", `Role: ${selectedRole}`);
    navigation.replace("UserDashboard", { role: selectedRole });
  }
} else {
  Alert.alert("Error", "Invalid FDH ID or Password.");
}
};


  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        behavior={Platform.select({ ios: "padding", android: undefined })}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          <ImageBackground
            source={require("../../Images/Background.png")}
            style={styles.hero}
            resizeMode="cover"
          >
            <View style={styles.formWrap}>
              <Text style={styles.sectionTitle}>Login</Text>

              {/* Display selected role */}
              <Text style={{ color: '#4765a7ff', fontWeight: '600', marginBottom: 12 }}>
                Selected Role: {selectedRole}
              </Text>

              <View style={{ gap: 12 }}>
                <View style={styles.inputWrap}>
                  <BlurView
                    style={StyleSheet.absoluteFill}
                    blurType="light"
                    blurAmount={15}
                    reducedTransparencyFallbackColor="#ffffff"
                  />
                  <TextInput
                    value={fdhId}
                    onChangeText={setFdhId}
                    placeholder="FDH ID"
                    placeholderTextColor={colors.muted}
                    style={styles.input}
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                </View>

                <View style={styles.inputWrap}>
                  <BlurView
                    style={StyleSheet.absoluteFill}
                    blurType="light"
                    blurAmount={15}
                    reducedTransparencyFallbackColor="#ffffff"
                  />
                  <TextInput
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Password"
                    placeholderTextColor={colors.muted}
                    style={styles.input}
                    secureTextEntry
                  />
                </View>
              </View>

              <View style={styles.actionsRow}>
                <TouchableOpacity
                  accessibilityRole="button"
                  onPress={() => navigation?.navigate?.("ForgotPassword")}
                >
                  <Text style={styles.forgot}>Forgot Password?</Text>
                </TouchableOpacity>

                <GlassButton
                  label="Sign In"
                  onPress={handleSignIn}
                  disabled={!canSubmit}
                  style={styles.signInButton}
                />
              </View>

              <View style={styles.footerRow}>
                <Text style={styles.footerText}>Don't have an account? </Text>
                <TouchableOpacity
                  onPress={() => navigation?.navigate?.("SignIn", { /* pass params here if needed */ })}
                >
                  <Text style={styles.footerLink}>Create Account</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ImageBackground>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const colors = {
  bg: "#FFFFFF",
  text: "#0B0F19",
  mutedText: "#4765a7ff",
  primary: "#4765a7ff",
  inputBg: "rgba(255,255,255,0.25)",
  inputBorder: "rgba(255,255,255,0.4)",
  muted: "#6B7280",
};

const glassButtonStyles = StyleSheet.create({
  glassBorder: { borderRadius: 18, padding: 1.4 },
  glassInner: {
    height: 55,
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: "rgba(255, 255, 255, 0)",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 14,
    elevation: 5,
  },
  tint: { ...StyleSheet.absoluteFillObject },
  innerEdgeShadowTop: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 18,
  },
  innerEdgeShadowBottom: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 20,
  },
  topGlare: {
    position: "absolute",
    top: 0,
    left: 6,
    right: 6,
    height: 14,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  sheen: {
    position: "absolute",
    width: "180%",
    height: "180%",
    left: "-40%",
    top: "-40%",
  },
  glassLabel: {
    fontSize: 17,
    fontWeight: "800",
    letterSpacing: 0.3,
    textShadowColor: "rgba(255,255,255,0.30)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
    color: "#4765a7ff",
  },
});

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  hero: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 300,
    paddingBottom: 60,
  },
  formWrap: {
    marginTop: 20,
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 14,
    padding: 20,
    overflow: "hidden",
  },
  sectionTitle: {
    fontSize: 18,
    color: colors.mutedText,
    fontWeight: "700",
    marginBottom: 14,
  },
  inputWrap: {
    borderRadius: 12,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.inputBorder,
  },
  input: {
    height: 48,
    paddingHorizontal: 14,
    color: colors.text,
    fontSize: 16,
  },
  actionsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 16,
  },
  forgot: { color: colors.mutedText, fontWeight: "600" },
  signInButton: { width: 140 },
  footerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 18,
  },
  footerText: { color: colors.muted, fontSize: 14 },
  footerLink: { color: colors.mutedText, fontWeight: "700", fontSize: 14 },
});
