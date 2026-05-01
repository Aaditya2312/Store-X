import React from "react";
import {
    View,
    Text,
    Image,
    TouchableOpacity,
    StyleSheet,
} from "react-native";
import { router } from "expo-router";
import { useSelector, useDispatch } from "react-redux";
import { addToCartThunk, fetchCartThunk, removeFromCartThunk, updateQuantityLocal } from "@/store/cartSlice";
import { RootState, AppDispatch } from "@/store/store";
import { toggleWishlist } from "@/store/wishlistSlice";
import { Ionicons } from "@expo/vector-icons";

type Product = {
    _id: string;
    name: string;
    price: number;
    image: string;
    stock: number;
    unit: string;
};

export default function ProductCard({ item }: { item: Product }) {
    const dispatch = useDispatch<AppDispatch>();
    const wishlistItems = useSelector((state: any) => state.wishlist.items);

    const isWishlisted = wishlistItems.some(
        (i: any) => i._id === item._id
    );
    const cartItems = useSelector((state: RootState) => state.cart.items);

    const cartItem = cartItems.find(i => i._id === item._id);

    const quantity = cartItem?.quantity || 0;

    const handleAddToCart = async () => {
        console.log("Button Pressed")
        await dispatch(addToCartThunk({
            productId: item._id,
            qty: 1,
        }));
        dispatch(fetchCartThunk());
    };
    return (
        <TouchableOpacity
            style={styles.card}
            activeOpacity={0.88}
            onPress={() =>
                router.push({
                    pathname: "/product/[id]",
                    params: { id: item._id },
                })
            }
        >

            <TouchableOpacity
                style={styles.wishlistBtn}
                onPress={() =>
                    dispatch(
                        toggleWishlist({
                            _id: item._id,
                            name: item.name,
                            price: item.price,
                            image: item.image,
                        })
                    )
                }
            >
                <Ionicons
                    name={isWishlisted ? "heart" : "heart-outline"}
                    size={20}
                    color={isWishlisted ? "red" : "#333"}
                />
            </TouchableOpacity>
            {/* IMAGE */}
            <View style={styles.imageBox}>
                <Image source={{ uri: item.image }} style={styles.image} />
            </View>

            {/* INFO */}
            <View style={styles.content}>
                <Text numberOfLines={1} style={styles.name}>
                    {item.name}
                </Text>

                {/* UNIT / META */}
                <Text style={styles.unit}>
                    {item.unit || "1 pc"}
                </Text>

                {/* PRICE ROW */}
                <View style={styles.bottomRow}>
                    <Text style={styles.price}>₹{item.price}</Text>

                    {/* <TouchableOpacity style={styles.addBtn}
                        onPress={(e) => {
                            e.stopPropagation(); // 👈 THIS LINE IS CRITICAL
                            handleAddToCart();
                        }}>
                        <Text style={styles.addText}>ADD</Text>
                    </TouchableOpacity> */}

                    {/* {quantity === 0 ? (
                        <TouchableOpacity
                            style={styles.addBtn}
                            onPress={(e) => {
                                e.stopPropagation();

                                dispatch(updateQuantityLocal({
                                    productId: item._id,
                                    qty: 1,
                                    name: item.name,
                                    price: item.price,
                                    image: item.image,
                                }));
                            }}
                        >
                            <Text style={styles.addText}>ADD</Text>
                        </TouchableOpacity>
                    ) : (
                        <View style={styles.qtyContainer}>
                            <TouchableOpacity
                                onPress={(e) => {
                                    e.stopPropagation();

                                    dispatch(updateQuantityLocal({
                                        productId: item._id,
                                        qty: quantity - 1,
                                    }));
                                }}
                            >
                                <Text style={styles.qtyBtn}>−</Text>
                            </TouchableOpacity>

                            <Text style={styles.qtyText}>{quantity}</Text>

                            <TouchableOpacity
                                onPress={(e) => {
                                    e.stopPropagation();

                                    dispatch(updateQuantityLocal({
                                        productId: item._id,
                                        qty: quantity + 1,
                                    }));
                                }}
                            >
                                <Text style={styles.qtyBtn}>+</Text>
                            </TouchableOpacity>
                        </View>
                    )} */}
                    {quantity === 0 ? (
                        <TouchableOpacity
                            style={styles.addBtn}
                            onPress={async (e) => {
                                e.stopPropagation();

                                await dispatch(addToCartThunk({
                                    productId: item._id,
                                    qty: 1,
                                }));

                                dispatch(fetchCartThunk());
                            }}
                        >
                            <Text style={styles.addText}>ADD</Text>
                        </TouchableOpacity>
                    ) : (
                        <View style={styles.qtyContainer}>
                            {/* MINUS */}
                            <TouchableOpacity
                                onPress={async (e) => {
                                    e.stopPropagation();

                                    if (quantity === 1) {
                                        await dispatch(removeFromCartThunk(item._id));
                                    } else {
                                        await dispatch(addToCartThunk({
                                            productId: item._id,
                                            qty: -1,
                                        }));
                                    }

                                    dispatch(fetchCartThunk());
                                }}
                            >
                                <Text style={styles.qtyBtn}>−</Text>
                            </TouchableOpacity>

                            {/* QTY */}
                            <Text style={styles.qtyText}>{quantity}</Text>

                            {/* PLUS */}
                            <TouchableOpacity
                                onPress={async (e) => {
                                    e.stopPropagation();

                                    await dispatch(addToCartThunk({
                                        productId: item._id,
                                        qty: 1,
                                    }));

                                    dispatch(fetchCartThunk());
                                }}
                            >
                                <Text style={styles.qtyBtn}>+</Text>
                            </TouchableOpacity>
                        </View>
                    )}
                </View>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        width: 135,
        backgroundColor: "#fff",
        borderRadius: 12,
        marginRight: 12,
        padding: 8,

        // subtle shadow (premium feel)
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
        elevation: 2,
    },

    imageBox: {
        backgroundColor: "#F7F7F7",
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        height: 90,
        marginBottom: 8,
    },

    image: {
        width: "93%",
        height: "93%",
        resizeMode: "cover",
        borderRadius: 10,
        overflow: 'hidden'
    },

    content: {
        gap: 2,
    },

    name: {
        fontSize: 13,
        fontWeight: "600",
        color: "#222",
    },

    unit: {
        fontSize: 11,
        color: "#888",
        marginBottom: 4,
    },

    bottomRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 4,
    },

    price: {
        fontSize: 14,
        fontWeight: "700",
        color: "#6A0DAD",
    },

    addBtn: {
        borderWidth: 1,
        borderColor: "#6A0DAD",
        paddingHorizontal: 10,
        paddingVertical: 3,
        borderRadius: 6,
    },

    addText: {
        color: "#6A0DAD",
        fontSize: 11,
        fontWeight: "700",
    },

    qtyContainer: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#6A0DAD",
        borderRadius: 6,
        paddingHorizontal: 6,
        paddingVertical: 2,
    },

    qtyBtn: {
        fontSize: 16,
        fontWeight: "700",
        color: "#6A0DAD",
        paddingHorizontal: 6,
    },

    qtyText: {
        fontSize: 13,
        fontWeight: "700",
        color: "#333",
        minWidth: 20,
        textAlign: "center",
    },

    wishlistBtn: {
        position: "absolute",
        top: 8,
        right: 8,
        backgroundColor: "#fff",
        padding: 6,
        borderRadius: 20,
        elevation: 3,
        zIndex: 10,
    },
});