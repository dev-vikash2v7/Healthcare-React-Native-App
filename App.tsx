import "./global.css"
import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';

import { StatusBar, StyleSheet, useColorScheme, View, Text } from 'react-native';
import { createNativeStackNavigator } from "@react-navigation/native-stack";
const Stack = createNativeStackNavigator();
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "./src/screens/HomeScreen";
import PharmacyScreen from "./src/screens/PharmacyScreen";
import SplashScreen from "./src/screens/SplashScreen";
import LoginScreen from "./src/screens/LoginScreen";
import RegisterScreen from "./src/screens/RegisterScreen";
import PreLoader from "./src/components/PreLoader";
import { AuthProvider , useAuth} from "./src/context/AuthContext";
import Svg, { ClipPath, Defs, G, Path, Rect } from "react-native-svg";

function BottomTabNavigator() {
  const colorScheme = useColorScheme();

const BottomTab = createBottomTabNavigator();


  return (
    <BottomTab.Navigator
      initialRouteName="Home"
      screenOptions={{
        tabBarActiveTintColor: '#4ECDC4',
        tabBarInactiveTintColor: '#999999',
        tabBarStyle: {
          backgroundColor: '#E5E5E5',
          borderTopLeftRadius: 15,
          borderTopRightRadius: 15,
          height: 70,
          paddingBottom: 10,
          paddingTop: 10,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
      }}
    >
    <BottomTab.Screen
    name="Home"
    component={HomeScreen}
    options={{
      headerShown: false,
      tabBarLabel: "Home",
      tabBarIcon: ({ color }) => <Svg width="26" height="26" viewBox="0 0 26 26" fill="none">
      <Path d="M24.5486 14.6047C25.316 14.6047 25.9932 13.8938 25.9932 12.9746C26.0383 12.5176 25.8578 12.1113 25.4966 11.7559L23.1131 9.39453V3.25C23.1131 2.35117 22.4675 1.625 21.6685 1.625H20.2239C19.4249 1.625 18.7794 2.35117 18.7794 3.25V5.11367L13.9717 0.355469C13.7008 0.101562 13.3397 0 13.0237 0C12.7077 0 12.3465 0.0507812 12.0305 0.40625L0.451427 11.7559C0.135428 12.1113 0 12.5176 0 12.9746C0 13.8887 0.631998 14.6047 1.44457 14.6047H2.88913V18.1441C2.88462 18.1898 2.88462 18.2355 2.88462 18.2863V23.9688C2.88462 25.091 3.69268 26 4.69033 26H5.41261C5.46678 26 5.52096 25.9949 5.57513 25.9898C5.64284 25.9949 5.71056 26 5.77827 26H7.22284H8.30626C9.30392 26 10.112 25.091 10.112 23.9688V22.75V19.5C10.112 18.6012 10.7575 17.875 11.5565 17.875H14.4457C15.2447 17.875 15.8902 18.6012 15.8902 19.5V22.75V23.9688C15.8902 25.091 16.6983 26 17.6959 26H18.7794H20.2465C20.3097 26 20.3729 26 20.4361 25.9949C20.4858 26 20.5354 26 20.5851 26H21.3074C22.305 26 23.1131 25.091 23.1131 23.9688V23.1461C23.1266 23.0141 23.1356 22.877 23.1356 22.7348L23.104 14.5996H24.5486V14.6047Z" fill="#47C2C4"/>
    </Svg>,
    }}
  />
  <BottomTab.Screen
    name="Pharmacy"
    component={PharmacyScreen}
    options={{
      headerShown: false,
      tabBarLabel: "Pharmacy",
      tabBarIcon: ({ color }) =>  <Svg width="26" height="26" viewBox="0 0 26 26" fill="none">
      <Path d="M5.57143 1.625V3.25H2.78571C1.24777 3.25 0 4.3418 0 5.6875V8.125H26V5.6875C26 4.3418 24.7522 3.25 23.2143 3.25H20.4286V1.625C20.4286 0.726172 19.5987 0 18.5714 0C17.5442 0 16.7143 0.726172 16.7143 1.625V3.25H9.28571V1.625C9.28571 0.726172 8.4558 0 7.42857 0C6.40134 0 5.57143 0.726172 5.57143 1.625ZM26 9.75H0V23.5625C0 24.9082 1.24777 26 2.78571 26H23.2143C24.7522 26 26 24.9082 26 23.5625V9.75Z" fill="#3C3B3B"/>
    </Svg>,
    }}
  />
  <BottomTab.Screen
    name="Records"
    component={HomeScreen}
    options={{
      headerShown: false,
      tabBarLabel: "Records",
      tabBarIcon: ({ color }) =>
       <Svg width="26" height="26" viewBox="0 0 26 26" fill="none">
      <G clipPath="url(#clip0_1_44)">
        <Path d="M0 3.25C0 1.45742 1.94323 0 4.33333 0H15.1667V6.5C15.1667 7.39883 16.1349 8.125 17.3333 8.125H26V22.75C26 24.5426 24.0568 26 21.6667 26H4.33333C1.94323 26 0 24.5426 0 22.75V3.25ZM26 6.5H17.3333V0L26 6.5Z" fill="#3B3B3B"/>
      </G>
      <Defs>
        <ClipPath id="clip0_1_44">
          <Rect width="26" height="26" fill="white"/>
        </ClipPath>
      </Defs>
    </Svg>,
    }}
  />
  <BottomTab.Screen
    name="Chat"
    component={HomeScreen}
    options={{
      headerShown: false,
      tabBarLabel: "Chat",
      tabBarIcon: ({ color }) =>  <Svg width="26" height="26" viewBox="0 0 26 26" fill="none">
      <Path d="M3.25 0C1.45742 0 0 1.45748 0 3.25014V17.8758C0 19.6684 1.45742 21.1259 3.25 21.1259H8.125V25.1886C8.125 25.4984 8.29766 25.7777 8.57188 25.9148C8.84609 26.0519 9.17617 26.0214 9.425 25.8386L15.7066 21.1259H22.75C24.5426 21.1259 26 19.6684 26 17.8758V3.25014C26 1.45748 24.5426 0 22.75 0H3.25Z" fill="#3B3B3B"/>
    </Svg>,
    }}
  />
    </BottomTab.Navigator>
  );
}

function App() {
  const { isLoading, isAuthenticated } = useAuth();
  const [showSplash, setShowSplash] = useState(true);
  const [showPreLoader, setShowPreLoader] = useState(false);

  useEffect(() => {
    const splashTimer = setTimeout(() => {
      setShowSplash(false);
      if (isAuthenticated) {
        setShowPreLoader(true);
        const preLoaderTimer = setTimeout(() => {
          setShowPreLoader(false);
        }, 3000);
        return () => clearTimeout(preLoaderTimer);
      }
    }, 3000);

    return () => clearTimeout(splashTimer);
  }, [isAuthenticated]);

  if (showSplash) {
    return <SplashScreen />;
  }

  if (isLoading) {
    return <SplashScreen />;
  }

  if (showPreLoader && isAuthenticated) {
    return <PreLoader />;
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {isAuthenticated ? (
            <Stack.Screen name="Root" component={BottomTabNavigator} />
          ) : (
            <>
              <Stack.Screen name="Login" component={LoginScreen} />
              <Stack.Screen name="Register" component={RegisterScreen} />
            </>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const AppWrapper = () => (
  <AuthProvider>
    <App />
  </AuthProvider>
);

export default AppWrapper;
