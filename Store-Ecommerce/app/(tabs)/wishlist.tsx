import React from "react";
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    TouchableOpacity,
} from "react-native";
import { useSelector } from "react-redux";
import ProductCard from "@/components/ProductCard";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

export default function WishlistScreen() {
    const wishlistItems = useSelector((state: any) => state.wishlist.items);

    if (wishlistItems.length === 0) {
        return (
            // <SafeAreaView style={styles.center}>
            //     <Text style={styles.emptyText}>No items in wishlist ❤️</Text>
            // </SafeAreaView>
            <SafeAreaView style={styles.emptyContainer}>
                <View style={styles.emptyBox}>

                    {/* ICON */}
                    <View style={styles.iconCircle}>
                        <Ionicons name="heart-outline" size={40} color="#6A0DAD" />
                    </View>

                    {/* TITLE */}
                    <Text style={styles.emptyTitle}>
                        Add items to wishlist
                    </Text>

                    {/* SUBTEXT */}
                    <Text style={styles.emptySubtitle}>
                        Looks like you haven’t added anything yet
                    </Text>

                    {/* BUTTON */}
                    <TouchableOpacity
                        style={styles.shopBtn}
                        onPress={() => router.push("/")}
                    >
                        <Text style={styles.shopBtnText}>
                            Start Shopping
                        </Text>
                    </TouchableOpacity>

                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>Wishlist</Text>

            <FlatList
                data={wishlistItems}
                keyExtractor={(item) => item._id}
                renderItem={({ item }) => <ProductCard item={item} />}
                contentContainerStyle={{ padding: 16 }}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F5F5F7",
    },
    title: {
        fontSize: 20,
        fontWeight: "700",
        margin: 16,
    },
    center: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    emptyText: {
        fontSize: 16,
        color: "#666",
    },
    emptyContainer: {
        flex: 1,
        backgroundColor: "#F5F5F7", // 👈 fixes black background
        justifyContent: "center",
        alignItems: "center",
    },

    emptyBox: {
        alignItems: "center",
        padding: 24,
    },

    iconCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: "#EEE",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 20,
    },

    emptyTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: "#222",
        marginBottom: 6,
    },

    emptySubtitle: {
        fontSize: 14,
        color: "#666",
        marginBottom: 20,
        textAlign: "center",
    },

    shopBtn: {
        backgroundColor: "#6A0DAD",
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 25,
        elevation: 3,
    },

    shopBtnText: {
        color: "#fff",
        fontWeight: "600",
        fontSize: 14,
    },
});