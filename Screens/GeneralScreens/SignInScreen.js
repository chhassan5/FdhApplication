import React, { useMemo, useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  Image,
  ImageBackground,
  Pressable,
  StyleSheet,
  Dimensions,
  Alert,
  ScrollView,
  Modal,
  Platform,
  TouchableOpacity,
  Animated,
} from 'react-native';

const roles = ['Admin', 'Doctor', 'Nurse', 'Patient'];

export default function SignInScreen({ navigation }) {
  const [selectedRole, setSelectedRole] = useState('Doctor');
  const [roleModalVisible, setRoleModalVisible] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const headerHeight = useMemo(() => {
    const h = Dimensions.get('window').height;
    return Math.max(200, Math.min(320, Math.round(h * 0.38)));
  }, []);

  // 🔹 Animation for badge
  const scaleAnim = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.3,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [scaleAnim]);

  const handleCreateAccount = () => {
    if (!acceptedTerms) {
      Alert.alert('Accept terms', 'Please accept the terms to continue.');
      return;
    }

    if (selectedRole === "Patient") {
      navigation.navigate("PatientScreen");
    } else {
      Alert.alert('Create Account', `Role: ${selectedRole}`);
      navigation.navigate('Register', { role: selectedRole });
    }
  };

  const handleSignIn = () => {
    if (!acceptedTerms) {
      Alert.alert('Accept terms', 'Please accept the terms to continue.');
      return;
    }

    if (selectedRole === "Patient") {
      navigation.navigate("PatientScreen");
    } else {
      navigation.navigate('Login', { selectedRole });
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <ImageBackground
        source={require('../../Images/Background.png')}
        style={[styles.header, { height: headerHeight }]}
        resizeMode="cover"
      >
        <View style={styles.headerOverlay} />
        <View style={styles.headerBottomCover} />

        <View style={styles.logoBadge}>
          <Image
            source={require('../../Images/Logo.png')}
            style={styles.logoImage}
            resizeMode="cover"
          />
        </View>
      </ImageBackground>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.welcome}>Welcome to</Text>
        <Text style={styles.title}>First Digital Hospital</Text>

        <Text style={styles.sectionTitle}>{"Let's Get Started"}</Text>

        {/* Role select */}
        <View style={styles.selectWrapper}>
          <Pressable
            onPress={() => setRoleModalVisible(true)}
            android_ripple={{ color: 'rgba(0,0,0,0.04)' }}
            style={styles.selectPressable}
          >
            <Text style={styles.selectText}>{selectedRole}</Text>
            <Text style={styles.selectCaret}>▾</Text>
          </Pressable>
        </View>

        {/* Buttons */}
        <View style={styles.ctaRow}>
          <TouchableOpacity
            style={[styles.button,{ paddingHorizontal: 12}]}
            onPress={handleCreateAccount}
          >
            <Text style={styles.buttonText}>Create Account</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, { marginLeft: 30, paddingHorizontal: 45,}]}
            onPress={handleSignIn}
          >
            <Text style={styles.buttonText}>Sign In</Text>
          </TouchableOpacity>
        </View>

        {/* 🔹 New Verification Button */}
        <View style={{ marginTop: 20 }}>
          <TouchableOpacity
            style={[styles.button, { alignSelf: "center", paddingHorizontal: 40 }]}
            onPress={() => navigation.navigate("Verification")}
          >
            <Text style={styles.buttonText}>Verification</Text>
          </TouchableOpacity>
        </View>

        {/* Terms */}
        <View style={styles.termsRow}>
          <Pressable
            onPress={() => setAcceptedTerms((v) => !v)}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: acceptedTerms }}
            style={({ pressed }) => [
              styles.checkbox,
              pressed && Platform.OS === 'ios' && { opacity: 0.7 },
            ]}
            android_ripple={{ color: 'rgba(0,0,0,0.06)', borderless: true }}
          >
            {acceptedTerms ? <View style={styles.checkboxMark} /> : null}
          </Pressable>
          <Text style={styles.termsText}>
            By continuing, you accept the terms of use and privacy policy
          </Text>
        </View>
      </View>

      {/* Role select modal */}
      <Modal
        visible={roleModalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setRoleModalVisible(false)}
      >
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setRoleModalVisible(false)}
        />
        <View style={styles.modalCard}>
          <Text style={styles.modalTitle}>Select role</Text>
          <ScrollView style={{ maxHeight: 280 }}>
            {roles.map((role) => (
              <Pressable
                key={role}
                onPress={() => {
                  setSelectedRole(role);
                  setRoleModalVisible(false);
                }}
                android_ripple={{ color: 'rgba(0,0,0,0.04)' }}
                style={({ pressed }) => [
                  styles.modalItem,
                  pressed && Platform.OS === 'ios' && { opacity: 0.6 },
                ]}
              >
                <Text
                  style={[
                    styles.modalItemText,
                    selectedRole === role && styles.modalItemTextActive,
                  ]}
                >
                  {role}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
          <Pressable
            onPress={() => setRoleModalVisible(false)}
            style={({ pressed }) => [
              styles.modalCancel,
              pressed && Platform.OS === 'ios' && { opacity: 0.7 },
            ]}
          >
            <Text style={styles.modalCancelText}>Cancel</Text>
          </Pressable>
        </View>
      </Modal>

      {/* Floating Chat Widget with ? badge */}
      <TouchableOpacity
        style={styles.chatWidget}
        onPress={() => navigation.navigate("PatientScreen")}
      >
        <Text style={styles.chatWidgetText}>💬</Text>

        {/* 🔹 Animated ? badge */}
        <Animated.View style={[styles.badge, { transform: [{ scale: scaleAnim }] }]}>
          <Text style={styles.badgeText}>?</Text>
        </Animated.View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffffe8' },
  header: {
    width: '100%',
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: '#ffffff',
  },
  headerOverlay: { ...StyleSheet.absoluteFillObject },
  headerBottomCover: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: '#ffffff',
    zIndex: 2,
  },
  logoBadge: {
    position: 'absolute',
    left: 18,
    bottom: 5,
    height: 120,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 4 },
  },
  logoImage: {
    width: 70,
    height: 70,
    borderRadius: 70,
    backgroundColor: '#1769aa',
  },
  content: { flex: 1, paddingHorizontal: 20 },
  welcome: { fontSize: 16, color: '#4765a7ff', marginBottom: 4 },
  title: {
    fontSize: 31,
    fontWeight: '800',
    color: '#4765a7ff',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4765a7ff',
    marginBottom: 10,
  },
  selectWrapper: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#ffffff',
    marginBottom: 20,
  },
  selectPressable: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selectText: { fontSize: 16, color: '#4765a7ff' },
  selectCaret: { fontSize: 18, color: '#6b7280', marginLeft: 8 },
  ctaRow: { flexDirection: 'row', marginBottom: 16 },
  button: {
    backgroundColor: 'rgba(255, 255, 255, 0.78)',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOpacity: 0.4,
    shadowRadius: 7,
    shadowOffset: {
      width: 0,
      height: 3,
    },
    elevation: 8,
    opacity: 0.7,
    borderWidth: 1.4,
    borderColor: "#d3ddeeff",
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0c3792ff',
  },
  termsRow: { flexDirection: 'row', alignItems: 'flex-start', marginTop: 4 },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#4765a7ff',
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxMark: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#4765a7ff',
  },
  termsText: {
    flex: 1,
    color: '#4765a7ff',
    fontSize: 12,
    lineHeight: 18,
    fontWeight: 'bold',
  },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.25)' },
  modalCard: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 16,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
    color: '#111827',
  },
  modalItem: { paddingVertical: 12 },
  modalItemText: { fontSize: 16, color: '#111827' },
  modalItemTextActive: { color: '#1d9bf0ff', fontWeight: '700' },
  modalCancel: {
    marginTop: 8,
    backgroundColor: '#f3f4f6',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    height: 44,
  },
  modalCancelText: { fontSize: 16, fontWeight: '700', color: '#111827' },

  // Chat Widget style
  chatWidget: {
    position: "absolute",
    bottom: 25,
    right: 25,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#4765a7ff',
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 8,
  },
  chatWidgetText: {
    fontSize: 26,
    color: "#fff",
  },
  badge: {
    position: "absolute",
    top: 6,
    right: 6,
    backgroundColor: "#ff4444",
    borderRadius: 12,
    width: 22,
    height: 22,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
  },
  badgeText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
  },
});
