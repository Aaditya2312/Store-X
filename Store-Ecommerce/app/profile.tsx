import React from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
} from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store/store";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { logout } from "@/store/authSlice";

export default function Profile() {
    const { user } = useSelector((state: RootState) => state.auth);
    const dispatch = useDispatch();

    const handleLogout = () => {
        dispatch(logout());
        router.replace("/");
    };

    return (
        <SafeAreaView style={styles.container}>

            {/* HEADER */}
            <View style={styles.header}>
                <Ionicons
                    name="arrow-back"
                    size={24}
                    onPress={() => router.back()}
                />
                <Text style={styles.title}>Profile</Text>
                <View style={{ width: 24 }} />
            </View>

            {/* USER CARD */}
            <View style={styles.card}>
                <View style={styles.avatar}>
                    <Ionicons name="person" size={40} color="#6A0DAD" />
                </View>

                <Text style={styles.name}>{user?.name || "Guest User"}</Text>

                <Text style={styles.info}>
                    📧 {user?.email || "Not available"}
                </Text>

                <Text style={styles.info}>
                    📞 {user?.phone || "Not available"}
                </Text>
            </View>

            {/* ACTIONS */}
            <View style={styles.actions}>
                <TouchableOpacity
                    style={styles.actionItem}
                    onPress={() => router.push("/orders")}
                >
                    <Ionicons name="receipt-outline" size={20} color="#333" />
                    <Text style={styles.actionText}>My Orders</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.logoutBtn}
                    onPress={handleLogout}
                >
                    <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>
            </View>

        </SafeAreaView>
    );
}

/* ---------- STYLES ---------- */

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F5F5F7",
        padding: 16,
    },

    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 20,
    },

    title: {
        fontSize: 18,
        fontWeight: "700",
    },

    card: {
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 20,
        alignItems: "center",
        elevation: 3,
    },

    avatar: {
        backgroundColor: "#eee",
        width: 80,
        height: 80,
        borderRadius: 40,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 10,
    },

    name: {
        fontSize: 18,
        fontWeight: "700",
        marginBottom: 6,
    },

    info: {
        color: "#555",
        marginBottom: 4,
    },

    actions: {
        marginTop: 30,
    },

    actionItem: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        backgroundColor: "#fff",
        padding: 14,
        borderRadius: 12,
        marginBottom: 10,
        elevation: 2,
    },

    actionText: {
        fontWeight: "600",
    },

    logoutBtn: {
        marginTop: 20,
        backgroundColor: "#6A0DAD",
        padding: 14,
        borderRadius: 12,
        alignItems: "center",
    },

    logoutText: {
        color: "#fff",
        fontWeight: "700",
    },
});