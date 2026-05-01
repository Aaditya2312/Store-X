import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams } from "expo-router";

import { productsByCategory, CategoryKey } from "@/data/products";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store"
import ProductCard from "@/components/ProductCard";

export default function CategoryScreen() {
    const { name } = useLocalSearchParams();

    const allProducts = useSelector(
        (state: RootState) => state.products.data
    );

    const products = allProducts.filter(
        (p: any) => p.category === name
    );

    return (
        <SafeAreaView style={styles.safeArea}>
            <Text style={styles.title}>{name}</Text>

            <FlatList
                data={products}
                renderItem={({ item }) => <ProductCard item={item} />}
                keyExtractor={(item) => item.id.toString()}
                numColumns={2}
                contentContainerStyle={{ padding: 16 }}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: "#F5F5F7" },
    title: {
        fontSize: 20,
        fontWeight: "700",
        margin: 16,
        color: "#222",
    },
});
