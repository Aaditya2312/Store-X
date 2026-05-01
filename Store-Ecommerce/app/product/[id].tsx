import React, { useEffect, useState } from "react";
import {
    View,
    Text,
    Image,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Dimensions,
    Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, router, Stack } from "expo-router";
import { productsByCategory } from "@/data/products";
import { useDispatch } from "react-redux";
import { addToCartThunk, fetchCartThunk } from "@/store/cartSlice";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { isLoggedIn } from "@/utils/auth";
import type { AppDispatch } from "@/store/store";
import { toggleWishlist } from "@/store/wishlistSlice";

const { height } = Dimensions.get("window");

export default function ProductDetails() {
    const { id } = useLocalSearchParams();
    const dispatch = useDispatch<AppDispatch>();
    const wishlistItems = useSelector((state: any) => state.wishlist.items);

    const { data: products } = useSelector(
        (state: RootState) => state.products
    );

    const product = products.find((p: any) => p._id === id);
    const isWishlisted = wishlistItems.some(
        (i: any) => i._id === product._id
    );

    const [qty, setQty] = useState(1);

    // useEffect(() => {
    //     dispatch(fetchCartThunk());
    // }, []);

    const handleAddToCart = async () => {

        const loggedIn = await isLoggedIn();

        if (!loggedIn) {

            Alert.alert(
                "Login Required",
                "Please login to add items to cart",
                [
                    {
                        text: "Login",
                        onPress: () => router.push("/login")
                    }
                ]
            );

            return;
        }

        await dispatch(
            addToCartThunk({
                productId: product._id,
                qty: qty,
            })
        );

        dispatch(fetchCartThunk());
    };

    if (!product)
        return (
            <SafeAreaView style={styles.safeArea}>
                <Text style={{ padding: 20 }}>Product not found</Text>
            </SafeAreaView>
        );

    return (
        <>
            <Stack.Screen options={{ headerShown: false }} />
            <SafeAreaView style={styles.safeArea}>
                {/* HERO IMAGE */}
                <View style={styles.hero}>
                    <Image source={{ uri: product.image }} style={styles.heroImage} />

                    {/* TOP BAR */}
                    <View style={styles.topBar}>
                        <TouchableOpacity onPress={() => router.back()}>
                            <Ionicons name="chevron-back" size={26} color="#fff" />
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={() =>
                                dispatch(
                                    toggleWishlist({
                                        _id: product._id,
                                        name: product.name,
                                        price: product.price,
                                        image: product.image,
                                    })
                                )
                            }
                        >
                            <Ionicons
                                name={isWishlisted ? "heart" : "heart-outline"}
                                size={24}
                                color={isWishlisted ? "red" : "#fff"}
                            />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* DETAILS */}
                <ScrollView style={styles.details}>
                    <Text style={styles.name}>{product.name}</Text>
                    <Text style={styles.price}>₹{product.price}</Text>

                    {/* INFO CHIPS */}
                    <View style={styles.chips}>
                        <Chip icon="leaf-outline" text="Fresh Quality" />
                        <Chip icon="time-outline" text="20 min Delivery" />
                        <Chip icon="shield-checkmark-outline" text="Trusted Store" />
                    </View>

                    <Text style={styles.section}>Description</Text>
                    <Text style={styles.desc}>
                        {product.description}
                    </Text>

                    <Text style={styles.section}>Why you'll love it</Text>
                    <Text style={styles.desc}>
                        • Premium freshness
                        • Fast delivery
                        • Easy return policy
                        • Trusted quality guarantee
                    </Text>

                    <View style={{ height: 120 }} />
                </ScrollView>

                {/* BOTTOM BAR */}
                <View style={styles.bottomBar}>
                    <View style={styles.qty}>
                        <TouchableOpacity onPress={() => qty > 1 && setQty(qty - 1)}>
                            <Text style={styles.qtyBtn}>−</Text>
                        </TouchableOpacity>

                        <Text style={styles.qtyText}>{qty}</Text>

                        <TouchableOpacity onPress={() => setQty(qty + 1)}>
                            <Text style={styles.qtyBtn}>＋</Text>
                        </TouchableOpacity>
                    </View>

                    <TouchableOpacity style={styles.cartBtn}
                        onPress={handleAddToCart}
                    >
                        <Text style={styles.cartText}>Add to Cart</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        </>
    );
}

const Chip = ({ icon, text }: any) => (
    <View style={styles.chip}>
        <Ionicons name={icon} size={16} color="#6A0DAD" />
        <Text style={styles.chipText}>{text}</Text>
    </View>
);

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: "#FAFAFC" },

    hero: {
        height: height * 0.42,
        backgroundColor: "#000",
    },

    heroImage: {
        width: "100%",
        height: "100%",
        resizeMode: "cover",
        opacity: 0.95,
    },

    topBar: {
        position: "absolute",
        top: 20,
        left: 16,
        right: 16,
        flexDirection: "row",
        justifyContent: "space-between",
    },

    details: {
        marginTop: -40,
        backgroundColor: "#FAFAFC",
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        padding: 20,
    },

    name: {
        fontSize: 26,
        fontWeight: "700",
        color: "#1C1C1E",
    },

    price: {
        fontSize: 24,
        marginTop: 6,
        color: "#6A0DAD",
        fontWeight: "800",
    },

    chips: {
        flexDirection: "row",
        flexWrap: "wrap",
        marginTop: 18,
        gap: 10,
    },

    chip: {
        flexDirection: "row",
        backgroundColor: "#F3ECFF",
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 14,
        alignItems: "center",
        gap: 6,
    },

    chipText: { color: "#4B2A8B", fontWeight: "600" },

    section: {
        marginTop: 26,
        fontSize: 18,
        fontWeight: "700",
    },

    desc: {
        marginTop: 8,
        color: "#555",
        lineHeight: 22,
        fontSize: 15,
    },

    bottomBar: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        flexDirection: "row",
        backgroundColor: "#fff",
        padding: 16,
        alignItems: "center",
        borderTopWidth: 1,
        borderColor: "#eee",
        gap: 14,
    },

    qty: {
        flexDirection: "row",
        backgroundColor: "#F1F1F5",
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 14,
        alignItems: "center",
        gap: 12,
    },

    qtyBtn: { fontSize: 20, fontWeight: "700" },
    qtyText: { fontSize: 16, fontWeight: "600" },

    cartBtn: {
        flex: 1,
        backgroundColor: "#6A0DAD",
        paddingVertical: 14,
        borderRadius: 16,
        alignItems: "center",
    },

    cartText: {
        color: "#fff",
        fontWeight: "700",
        fontSize: 16,
    },
});