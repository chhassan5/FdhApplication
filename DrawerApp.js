import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import {
  DashboardScreen,
  MyAccountScreen,
  OCRMLScreen,
  ProfileScreen
} from './Screens/AdminScreens/AdminDashboard';

const Drawer = createDrawerNavigator();

export default function DrawerApp() {
  return (
    <Drawer.Navigator
       screenOptions={{
    gestureEnabled: true, // 👈 swipe se drawer khulega
    swipeEdgeWidth: 300,  // 👈 screen ke kitne edge se swipe allow
    drawerActiveTintColor: '#0057D9',
    drawerLabelStyle: { fontSize: 16 },
  }}
    >
      <Drawer.Screen name="Dashboard" component={DashboardScreen} />
      <Drawer.Screen name="My Account" component={MyAccountScreen} />
      <Drawer.Screen name="OCR / ML" component={OCRMLScreen} />
      <Drawer.Screen name="Profile" component={ProfileScreen} />
    </Drawer.Navigator>
  );
}
