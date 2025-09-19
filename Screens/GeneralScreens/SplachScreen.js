import React, { useEffect } from "react";
import { SafeAreaView, View, Image, ActivityIndicator, StyleSheet } from "react-native";

const SPLASH_DURATION = 2000; // 2 seconds

export default function SplashScreen({ navigation }) {
  useEffect(() => {
    const t = setTimeout(() => navigation.replace("SignIn"), SPLASH_DURATION);
    return () => clearTimeout(t);
  }, [navigation]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.logoWrap}>
        <Image
          source={require("../../Images/Logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>
      <ActivityIndicator size="small" color="#1e63b6" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#ffffff" },
  logoWrap: { width: 148, height: 148, borderRadius: 74, alignItems: "center", justifyContent: "center", backgroundColor: "#eaeff7", marginBottom: 24 },
  logo: { width: 120, height: 120 },
});
