import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Alert,
} from "react-native";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { useDispatch } from "react-redux";
import { createOrderThunk } from "@/store/orderSlice";
import { clearCart } from "@/store/cartSlice";
import { AppDispatch } from "@/store/store";
import { router } from "expo-router";
import RazorpayCheckout from "react-native-razorpay";
import { createRazorpayOrderAPI } from "@/services/api";
import * as WebBrowser from "expo-web-browser";

export default function Checkout() {
    const dispatch = useDispatch<AppDispatch>();
    const cartItems = useSelector((state: RootState) => state.cart.items);
    const { user } = useSelector((state: RootState) => state.auth);

    const [selectedAddressIndex, setSelectedAddressIndex] = useState(0);
    const [paymentMethod, setPaymentMethod] = useState("COD");
    console.log("USER FULL CHECKOUT:", JSON.stringify(user, null, 2));

    /* ---------- PRICE CALC ---------- */

    const subTotal = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const delivery = 40;
    const tax = subTotal * 0.05;
    const total = Number((subTotal + delivery + tax).toFixed(2));


    /* ---------- PLACE ORDER ---------- */

    const handlePlaceOrder = async () => {

        if (cartItems.length === 0) {
            Alert.alert("Empty Cart", "Add items before placing order");
            return;
        }

        if (!user) {
            Alert.alert("Login Required");
            return;
        }

        const selectedAddress = user?.address?.[selectedAddressIndex];

        if (!selectedAddress) {
            Alert.alert("Select Address");
            return;
        }

        if (paymentMethod === "COD") {
            // COD flow (same as before)

            await dispatch(createOrderThunk({
                products: cartItems.map(item => ({
                    productId: item._id,
                    qty: item.quantity,
                    price: item.price,
                })),
                paymentMethod: "COD",
                address: selectedAddress,
            }));

            dispatch(clearCart());
            router.push("/order-success");
        }

        else if (paymentMethod === "ONLINE") {

            // 1. create razorpay order
            const order = await createRazorpayOrderAPI(total);

            const options = {
                description: "Grocery Payment",
                currency: "INR",
                key: "rzp_test_xxxxx", // 👈 same as backend
                amount: order.amount,
                name: "Your App",
                order_id: order.id,

                handler: async (response: any) => {

                    // 2. verify payment
                    await fetch("http://192.168.29.252:5000/api/payment/verify", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(response),
                    });
                    console.log("RAZORPAY RESPONSE:", response);

                    // 3. create order in DB
                    await dispatch(createOrderThunk({
                        products: cartItems.map(item => ({
                            productId: item._id,
                            qty: item.quantity,
                            price: item.price,
                        })),
                        paymentMethod: "ONLINE",
                        address: selectedAddress,
                    }));

                    dispatch(clearCart());
                    router.push("/order-success");
                },

                prefill: {
                    email: user.email,
                    contact: user.phone,
                    name: user.name,
                },

                theme: { color: "#6A0DAD" },
            };

            await WebBrowser.openBrowserAsync(
                `https://rzp.io/l/${order.id}`
            );
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 140 }}>

                {/* HEADER */}
                <Text style={styles.title}>Checkout</Text>

                {/* USER INFO */}
                <View style={styles.userCard}>
                    <Text style={styles.userText}>👤 {user?.name}</Text>
                    <Text style={styles.userSub}>📞 {user?.phone}</Text>
                </View>

                {/* ADDRESS SECTION */}
                <Text style={styles.sectionTitle}>Select Delivery Address</Text>

                {user?.address?.map((addr: any, index: number) => (

                    <TouchableOpacity
                        key={index}
                        onPress={() => setSelectedAddressIndex(index)}
                        style={[
                            styles.addressCard,
                            selectedAddressIndex === index && styles.selectedAddress
                        ]}
                    >
                        <Text style={styles.addressText}>
                            {addr.address}
                        </Text>

                        <Text style={styles.pincodeText}>
                            {addr.pincode}
                        </Text>

                        {selectedAddressIndex === index && (
                            <Text style={styles.selectedTag}>✓ Selected</Text>
                        )}
                    </TouchableOpacity>

                ))}

                {/* ORDER SUMMARY */}
                <Text style={styles.sectionTitle}>Order Summary</Text>

                {cartItems.map((item) => (
                    <View key={item._id} style={styles.itemRow}>
                        <Text style={styles.itemName}>{item.name}</Text>
                        <Text style={styles.itemQty}>
                            x{item.quantity} • ₹{item.price}
                        </Text>
                    </View>
                ))}

                {/* BILL */}
                <View style={styles.billBox}>
                    <Row label="Subtotal" value={subTotal} />
                    <Row label="Delivery" value={delivery} />
                    <Row label="Tax" value={tax} />
                    <View style={styles.divider} />
                    <Row label="Total" value={total} bold />
                </View>
                <Text style={styles.sectionTitle}>Payment Method</Text>

                <TouchableOpacity
                    onPress={() => setPaymentMethod("COD")}
                    style={[
                        styles.paymentCard,
                        paymentMethod === "COD" && styles.selectedPayment
                    ]}
                >
                    <Text style={styles.paymentText}>Cash on Delivery</Text>
                </TouchableOpacity>

                {/* <TouchableOpacity
                    onPress={() => setPaymentMethod("ONLINE")}
                    style={[
                        styles.paymentCard,
                        paymentMethod === "ONLINE" && styles.selectedPayment
                    ]}
                >
                    <Text style={styles.paymentText}>Pay Online</Text>
                </TouchableOpacity> */}

                <View style={{ height: 120 }} />
            </ScrollView>


            {/* BUTTON */}
            <View style={styles.bottomContainer}>
                <TouchableOpacity onPress={handlePlaceOrder}>
                    <LinearGradient
                        colors={["#6A0DAD", "#8A2BE2"]}
                        style={styles.checkoutBtn}
                    >
                        <Text style={styles.checkoutText}>
                            Place Order • ₹{total.toFixed(1)}
                        </Text>
                    </LinearGradient>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

/* ---------- ROW ---------- */

const Row = ({ label, value, bold }: any) => (
    <View style={styles.row}>
        <Text style={bold ? styles.boldText : styles.normalText}>{label}</Text>
        <Text style={bold ? styles.boldText : styles.normalText}>
            ₹ {value.toFixed(1)}
        </Text>
    </View>
);

/* ---------- STYLES ---------- */

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#F5F5F7",
        padding: 16,
    },

    title: {
        fontSize: 24,
        fontWeight: "700",
        marginBottom: 16,
    },

    sectionTitle: {
        fontSize: 16,
        fontWeight: "600",
        marginBottom: 10,
        marginTop: 10,
    },

    userCard: {
        backgroundColor: "#fff",
        padding: 14,
        borderRadius: 12,
        marginBottom: 14,
        elevation: 2,
    },

    userText: {
        fontWeight: "700",
        fontSize: 16,
    },

    userSub: {
        color: "#666",
        marginTop: 4,
    },

    addressCard: {
        backgroundColor: "#fff",
        padding: 14,
        borderRadius: 12,
        marginBottom: 10,
        elevation: 2,
    },

    selectedAddress: {
        borderWidth: 2,
        borderColor: "#6A0DAD",
    },

    addressText: {
        fontWeight: "600",
    },

    pincodeText: {
        color: "#666",
        marginTop: 4,
    },

    selectedTag: {
        marginTop: 6,
        color: "#6A0DAD",
        fontWeight: "600",
    },

    itemRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 8,
    },

    itemName: {
        fontWeight: "600",
    },

    itemQty: {
        color: "#666",
    },

    billBox: {
        backgroundColor: "#fff",
        padding: 16,
        borderRadius: 14,
        marginTop: 12,
        elevation: 2,
    },

    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 8,
    },

    normalText: {
        color: "#444",
    },

    boldText: {
        fontWeight: "700",
        fontSize: 16,
    },

    divider: {
        height: 1,
        backgroundColor: "#eee",
        marginVertical: 10,
    },

    checkoutBtn: {
        padding: 16,
        borderRadius: 30,
        alignItems: "center",
    },

    bottomContainer: {
        position: "absolute",
        bottom: 20,
        left: 16,
        right: 16,
        zIndex: 100,
        elevation: 10,
    },

    checkoutText: {
        color: "#fff",
        fontWeight: "700",
        fontSize: 16,
    },
    paymentCard: {
        backgroundColor: "#fff",
        padding: 14,
        borderRadius: 12,
        marginBottom: 12,
        elevation: 2,
    },

    selectedPayment: {
        borderWidth: 2,
        borderColor: "#6A0DAD",
    },

    paymentText: {
        fontWeight: "600",
    },
});