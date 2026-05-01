import React from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
} from "react-native";
import {
    DrawerContentScrollView,
    DrawerItem,
} from "@react-navigation/drawer";
import { Ionicons } from "@expo/vector-icons";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "@/store/authSlice";
import { router } from "expo-router";

export default function CustomDrawer(props: any) {
    const { user } = useSelector((state: any) => state.auth);
    const dispatch = useDispatch();

    return (
        <View style={{ flex: 1 }}>
            <DrawerContentScrollView {...props}>

                {/* 🔥 HEADER */}
                <View style={styles.header}>
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>
                            {user?.name?.[0] || "U"}
                        </Text>
                    </View>

                    <View>
                        <Text style={styles.name}>
                            {user?.name || "Guest User"}
                        </Text>
                        <Text style={styles.subtitle}>
                            Welcome back 👋
                        </Text>
                    </View>
                </View>

                {/* 🔹 MENU ITEMS */}

                <DrawerItem
                    label="Home"
                    labelStyle={{ color: "#28282B", fontWeight: "600" }}
                    icon={() => (
                        <Ionicons name="home-outline" size={22} color="#28282B" />
                    )}
                    style={{ marginVertical: 2 }}
                    onPress={() => router.push("/")}
                />

                <DrawerItem
                    label="Orders"
                    labelStyle={{ color: "#28282B", fontWeight: "600" }}
                    icon={() => (
                        <Ionicons name="receipt-outline" size={22} color="#28282B" />
                    )}
                    style={{ marginVertical: 2 }}
                    onPress={() => router.push("/orders")}
                />

                {/* <DrawerItem
          label="Profile"
          icon={({ color, size }) => (
            <Ionicons name="person-outline" size={size} color={color} />
          )}
          onPress={() => router.push("/profile")}
        /> */}

            </DrawerContentScrollView>

            {/* 🔥 LOGOUT */}
            <TouchableOpacity
                style={styles.logout}
                onPress={() => {
                    dispatch(logout());
                    router.replace("/");
                }}
            >
                <Ionicons name="log-out-outline" size={22} color="red" />
                <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: "row",
        alignItems: "center",
        padding: 16,
        marginBottom: 10,
    },

    avatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: "#6A0DAD",
        justifyContent: "center",
        alignItems: "center",
        marginRight: 12,
    },

    avatarText: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "700",
    },

    name: {
        fontSize: 16,
        fontWeight: "700",
    },

    subtitle: {
        color: "#777",
        marginTop: 2,
    },

    logout: {
        flexDirection: "row",
        alignItems: "center",
        padding: 16,
        borderTopWidth: 1,
        borderColor: "#eee",
    },

    logoutText: {
        marginLeft: 10,
        color: "red",
        fontWeight: "600",
    },
});