import React, { useEffect } from "react";
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    ActivityIndicator,
    TouchableOpacity,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "@/store/store";
import { cancelOrderThunk, fetchMyOrdersThunk } from "@/store/orderSlice";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Orders() {
    const dispatch = useDispatch<AppDispatch>();

    const { orders, loading } = useSelector(
        (state: RootState) => state.order
    );

    useEffect(() => {
        dispatch(fetchMyOrdersThunk());
    }, []);

    if (loading) {
        return <ActivityIndicator style={{ marginTop: 50 }} />;
    }

    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>My Orders</Text>

            <FlatList
                data={orders}
                keyExtractor={(item) => item._id}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Text style={styles.orderId}>
                            Order ID: {item._id.slice(-6)}
                        </Text>

                        <Text style={styles.status}>
                            Status: {item.status}
                        </Text>

                        {item.products.map((p: any, i: number) => (
                            <Text key={i} style={styles.product}>
                                • {p.productId?.name} x{p.qty}
                            </Text>
                        ))}

                        <Text style={styles.total}>
                            ₹ {item.totalAmount}
                        </Text>

                        {/* ✅ CANCEL BUTTON (ADD HERE) */}
                        {item.status === "Pending" && (
                            <TouchableOpacity
                                onPress={() => dispatch(cancelOrderThunk(item._id))}
                                style={{
                                    marginTop: 10,
                                    backgroundColor: "#FFE5E5",
                                    padding: 10,
                                    borderRadius: 10,
                                    alignItems: "center"
                                }}
                            >
                                <Text style={{ color: "#FF3B30", fontWeight: "600" }}>
                                    Cancel Order
                                </Text>
                            </TouchableOpacity>
                        )}
                    </View>
                )}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F5F5F7",
        padding: 16,
    },

    title: {
        fontSize: 22,
        fontWeight: "700",
        marginBottom: 16,
    },

    card: {
        backgroundColor: "#fff",
        padding: 14,
        borderRadius: 12,
        marginBottom: 12,
        elevation: 2,
    },

    orderId: {
        fontWeight: "700",
    },

    status: {
        marginTop: 4,
        color: "#6A0DAD",
        fontWeight: "600",
    },

    product: {
        marginTop: 4,
        color: "#444",
    },

    total: {
        marginTop: 8,
        fontWeight: "700",
    },
});