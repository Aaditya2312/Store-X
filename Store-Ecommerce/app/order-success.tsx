import React from "react";
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";

export default function OrderSuccess() {
    return (
        <SafeAreaView style={styles.container}>

            {/* SUCCESS ICON */}
            <View style={styles.iconWrapper}>
                <LinearGradient
                    colors={["#6A0DAD", "#8A2BE2"]}
                    style={styles.iconCircle}
                >
                    <Ionicons name="checkmark" size={48} color="#fff" />
                </LinearGradient>
            </View>

            {/* TITLE */}
            <Text style={styles.title}>Order Placed Successfully 🎉</Text>

            {/* SUBTEXT */}
            <Text style={styles.subtitle}>
                Your order has been placed and is being processed.
                {"\n"}You will receive updates shortly.
            </Text>

            {/* ORDER INFO CARD */}
            <View style={styles.card}>
                <InfoRow label="Payment" value="Cash on Delivery" />
                <InfoRow label="Delivery Time" value="20–30 mins" />
                <InfoRow label="Status" value="Processing" />
            </View>

            {/* ACTION BUTTONS */}

            <TouchableOpacity
                onPress={() => router.replace("/(tabs)")}
                style={styles.primaryBtn}
            >
                <LinearGradient
                    colors={["#6A0DAD", "#8A2BE2"]}
                    style={styles.gradientBtn}
                >
                    <Text style={styles.primaryText}>Continue Shopping</Text>
                </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
                onPress={() => router.push("/orders")}
                style={styles.secondaryBtn}
            >
                <Text style={styles.secondaryText}>View My Orders</Text>
            </TouchableOpacity>

        </SafeAreaView>
    );
}

/* ---------- REUSABLE ROW ---------- */

const InfoRow = ({ label, value }: any) => (
    <View style={styles.row}>
        <Text style={styles.rowLabel}>{label}</Text>
        <Text style={styles.rowValue}>{value}</Text>
    </View>
);

/* ---------- STYLES ---------- */

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F5F5F7",
        alignItems: "center",
        padding: 20,
        justifyContent: "center",
    },

    iconWrapper: {
        marginBottom: 20,
    },

    iconCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        alignItems: "center",
        justifyContent: "center",
        elevation: 6,
    },

    title: {
        fontSize: 22,
        fontWeight: "700",
        textAlign: "center",
        marginBottom: 10,
    },

    subtitle: {
        textAlign: "center",
        color: "#666",
        marginBottom: 20,
        lineHeight: 20,
    },

    card: {
        width: "100%",
        backgroundColor: "#fff",
        padding: 16,
        borderRadius: 14,
        marginBottom: 30,
        elevation: 3,
    },

    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 10,
    },

    rowLabel: {
        color: "#666",
    },

    rowValue: {
        fontWeight: "600",
    },

    primaryBtn: {
        width: "100%",
        borderRadius: 30,
        overflow: "hidden",
        marginBottom: 12,
    },

    gradientBtn: {
        padding: 16,
        alignItems: "center",
    },

    primaryText: {
        color: "#fff",
        fontWeight: "700",
        fontSize: 16,
    },

    secondaryBtn: {
        padding: 10,
    },

    secondaryText: {
        color: "#6A0DAD",
        fontWeight: "600",
    },
});