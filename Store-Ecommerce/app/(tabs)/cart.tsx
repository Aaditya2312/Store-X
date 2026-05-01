import React, { useEffect, useState } from "react";
import {
    View,
    Text,
    FlatList,
    Image,
    TouchableOpacity,
    StyleSheet,
    StatusBar,
} from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import {
    addToCartThunk,
    fetchCartThunk,
    removeFromCartThunk,
    removeItemLocal,
    updateQuantityLocal,
} from "@/store/cartSlice";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

export default function CartScreen() {
    const dispatch = useDispatch<AppDispatch>();
    const cartItems = useSelector((state: RootState) => state.cart.items);
    const insets = useSafeAreaInsets();

    const [showBreakdown, setShowBreakdown] = useState(false);

    useEffect(() => {
        dispatch(fetchCartThunk());
    }, []);

    const subTotal = (cartItems || []).reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const tax = subTotal * 0.05;
    const service = cartItems.length > 0 ? 40 : 0;
    const total = subTotal + tax + service;

    if (cartItems.length === 0) {
        return (
            <SafeAreaView style={styles.emptyContainer}>
                <View style={styles.emptyBox}>

                    {/* ICON */}
                    <View style={styles.iconCircle}>
                        <Ionicons name="cart-outline" size={40} color="#6A0DAD" />
                    </View>

                    {/* TITLE */}
                    <Text style={styles.emptyTitle}>
                        Your cart is empty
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
        <SafeAreaView style={[styles.container, { paddingTop: insets.top + 1 }]}>
            <StatusBar barStyle="dark-content" />

            {/* HEADER */}
            <View style={styles.header}>
                <Text style={styles.title}>My Cart ({(cartItems || []).length})</Text>
                <Text style={styles.pincode}>Pincode: 380015</Text>
            </View>

            {/* CART ITEMS */}
            <FlatList
                data={cartItems}
                keyExtractor={(item) => item._id}
                contentContainerStyle={{ paddingBottom: 160 }}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => (
                    <View style={styles.card}>

                        {/* REMOVE BUTTON */}
                        <TouchableOpacity
                            style={styles.removeBtn}
                            onPress={async () => {
                                await dispatch(removeFromCartThunk(item._id));
                                dispatch(fetchCartThunk());
                            }}
                        >
                            <Ionicons name="trash-outline" size={18} color="#FF3B30" />
                        </TouchableOpacity>

                        <Image source={{ uri: item.image }} style={styles.image} />

                        <View style={{ flex: 1 }}>
                            <Text style={styles.itemName}>{item.name}</Text>
                            <Text style={styles.itemSub}>₹ {item.price} / kg</Text>

                            <View style={styles.qtyRow}>
                                <TouchableOpacity
                                    style={styles.qtyBtn}
                                    onPress={() => {
                                        if (item.quantity > 1) {
                                            // ✅ Instant UI update
                                            dispatch(updateQuantityLocal({
                                                productId: item._id,
                                                qty: item.quantity - 1
                                            }));

                                            // ✅ Backend sync
                                            dispatch(addToCartThunk({
                                                productId: item._id,
                                                qty: item.quantity - 1
                                            }));
                                        } else {
                                            // ✅ Instant remove
                                            dispatch(removeItemLocal(item._id));

                                            // ✅ Backend remove
                                            dispatch(removeFromCartThunk(item._id));
                                        }
                                    }}
                                >
                                    <Text style={styles.qtyText}>−</Text>
                                </TouchableOpacity>

                                <Text style={styles.qtyNumber}>{item.quantity}</Text>

                                <TouchableOpacity
                                    style={styles.qtyBtn}
                                    onPress={() => {
                                        // ✅ Instant UI update
                                        dispatch(updateQuantityLocal({
                                            productId: item._id,
                                            qty: item.quantity + 1
                                        }));

                                        dispatch(addToCartThunk({
                                            productId: item._id,
                                            qty: item.quantity + 1
                                        }))
                                    }}
                                >
                                    <Text style={styles.qtyText}>＋</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        <Text style={styles.itemTotal}>
                            ₹ {item.price * item.quantity}
                        </Text>
                    </View>
                )}
            />

            {/* BILL SECTION */}
            <View style={styles.billContainer}>
                <TouchableOpacity
                    onPress={() => setShowBreakdown(!showBreakdown)}
                    style={styles.billHeader}
                >
                    <Text style={styles.billTitle}>Total : ₹ {total.toFixed(1)}</Text>
                    <Text style={styles.dropdown}>{showBreakdown ? "▲" : "▼"}</Text>
                </TouchableOpacity>

                {showBreakdown && (
                    <View style={styles.breakdown}>
                        <View style={styles.row}>
                            <Text>Sub Total</Text>
                            <Text>₹ {subTotal.toFixed(1)}</Text>
                        </View>
                        <View style={styles.row}>
                            <Text>Tax 5%</Text>
                            <Text>₹ {tax.toFixed(1)}</Text>
                        </View>
                        <View style={styles.row}>
                            <Text>Service</Text>
                            <Text>₹ {service}</Text>
                        </View>
                    </View>
                )}

                <TouchableOpacity style={styles.checkoutBtn}
                    onPress={() => router.push({ pathname: "/checkout" })}
                >
                    <Text style={styles.checkoutText}>CHECKOUT</Text>

                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F4F6F8",
        paddingHorizontal: 16,
    },

    header: {
        marginBottom: 18,
        paddingHorizontal: 4,
    },

    center: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },

    title: {
        fontSize: 22,
        fontWeight: "700",
        color: "#1E1E1E",
    },

    pincode: {
        marginTop: 4,
        color: "#666",
    },

    card: {
        flexDirection: "row",
        backgroundColor: "#fff",
        borderRadius: 14,
        padding: 12,
        marginBottom: 14,
        alignItems: "center",
        elevation: 2,
    },

    image: {
        width: 65,
        height: 65,
        borderRadius: 12,
        marginRight: 12,
    },

    itemName: {
        fontWeight: "600",
        fontSize: 15,
        color: "#222",
    },

    itemSub: {
        fontSize: 13,
        color: "#777",
        marginTop: 2,
    },

    qtyRow: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 8,
    },

    qtyBtn: {
        backgroundColor: "#FBE5C8",
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 20,
    },

    qtyText: {
        fontSize: 18,
        fontWeight: "700",
        color: "#F7931E",
    },

    qtyNumber: {
        marginHorizontal: 12,
        fontWeight: "600",
    },

    itemTotal: {
        fontWeight: "600",
        fontSize: 15,
    },

    billContainer: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: "#EAF6F2",
        padding: 16,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
    },

    billHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 10,
    },

    billTitle: {
        fontSize: 16,
        fontWeight: "700",
    },

    dropdown: {
        fontSize: 16,
    },

    breakdown: {
        marginBottom: 12,
    },

    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 6,
    },

    checkoutBtn: {
        backgroundColor: "#FF8C00",
        paddingVertical: 14,
        borderRadius: 30,
        alignItems: "center",
    },

    checkoutText: {
        color: "#fff",
        fontWeight: "700",
        fontSize: 15,
        letterSpacing: 1,
    },

    removeBtn: {
        position: "absolute",
        top: 8,
        right: 8,
        backgroundColor: "#FFF0F0",
        padding: 6,
        borderRadius: 20,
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