import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { Provider, useDispatch } from "react-redux";
import { store, persistor } from "@/store/store";
import { PersistGate } from "redux-persist/integration/react";

import { useColorScheme } from '@/hooks/use-color-scheme';
import { Drawer } from "expo-router/drawer";
import CustomDrawer from '@/components/CustomDrawer';

/* ---------------- ROOT LAYOUT ---------------- */

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <AppContent colorScheme={colorScheme} />
      </PersistGate>
    </Provider>
  );
}

/* ---------------- APP CONTENT (IMPORTANT) ---------------- */

function AppContent({ colorScheme }: { colorScheme: any }) {

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>

      <Drawer
        initialRouteName="(tabs)"
        screenOptions={{
          drawerActiveTintColor: "#28282B",
          drawerInactiveTintColor: "#555",
          headerShown: false,
          drawerStyle: {
            width: 280,
            backgroundColor: "#fff", // clean white
          },

        }}
        drawerContent={(props) => <CustomDrawer {...props} />} // 👈 IMPORTANT
      >
        <Drawer.Screen name="(tabs)" options={{ title: "Home" }} />
        <Drawer.Screen name="cart" options={{ title: "Cart" }} />
        <Drawer.Screen name="orders" options={{ title: "Orders" }} />
        {/* <Drawer.Screen name="profile" options={{ title: "Profile" }} /> */}

        {/* HIDDEN ROUTES */}
        <Drawer.Screen name="checkout" options={{ drawerItemStyle: { display: "none" } }} />
        <Drawer.Screen name="order-success" options={{ drawerItemStyle: { display: "none" } }} />
        <Drawer.Screen name="modal" options={{ drawerItemStyle: { display: "none" } }} />
        <Drawer.Screen name="category/[name]" options={{ drawerItemStyle: { display: "none" } }} />
        <Drawer.Screen name="product/[id]" options={{ drawerItemStyle: { display: "none" } }} />
        <Drawer.Screen name="(auth)" options={{ drawerItemStyle: { display: "none" } }} />
      </Drawer>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}