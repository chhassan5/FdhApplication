import React, { useLayoutEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import OcrScreen from './OcrScreen'; // Apni file ka path sahi karo

export function DashboardScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Dashboard Screen</Text>
    </View>
  );
}

export function MyAccountScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>My Account Screen</Text>
    </View>
  );
}

// OCRMLScreen with drawer swipe disabled
export function OCRMLScreen({ navigation }) {
  useLayoutEffect(() => {
    navigation.setOptions({
      swipeEnabled: false, // Drawer swipe disable
    });
  }, [navigation]);

  return <OcrScreen />;
}

export function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Profile Screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});
