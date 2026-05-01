// import React, { useEffect, useRef } from "react";
// import {
//   View,
//   Text,
//   FlatList,
//   Image,
//   TouchableOpacity,
//   StyleSheet,
//   ScrollView,
//   LayoutChangeEvent,
//   ActivityIndicator,
// } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { Ionicons } from "@expo/vector-icons";
// import { router } from "expo-router";

// import { useDispatch, useSelector } from "react-redux";
// import { RootState, AppDispatch } from "@/store/store";
// import { fetchCategories } from "@/store/categorySlice";
// import { fetchProducts } from "@/store/productSlice";
// import ProductCard from "@/components/ProductCard";
// import { logout } from "@/store/authSlice";

// export default function HomeScreen() {
//   const dispatch = useDispatch<AppDispatch>();

//   const { user } = useSelector((state: RootState) => state.auth);

//   const { data: categories, loading, error } = useSelector(
//     (state: RootState) => state.categories
//   );

//   const {
//     data: products,
//     loading: productLoading,
//     error: productError,
//   } = useSelector((state: RootState) => state.products);

//   // console.log("PRODUCTS FROM REDUX:", products);
//   // console.log("CATEGORIES:", categories);

//   const scrollRef = useRef<ScrollView>(null);
//   const sectionPositions = useRef<Record<string, number>>({});

//   useEffect(() => {
//     dispatch(fetchCategories());
//   }, []);

//   useEffect(() => {
//     dispatch(fetchProducts());
//   }, []);

//   const scrollToCategory = (name: string) => {
//     const y = sectionPositions.current[name];
//     if (scrollRef.current && y !== undefined) {
//       scrollRef.current.scrollTo({ y: y - 10, animated: true });
//     }
//   };

//   /* ---------- LOADING UI ---------- */
//   if (loading) {
//     return (
//       <SafeAreaView style={styles.center}>
//         <ActivityIndicator size="large" color="#6A0DAD" />
//         <Text style={{ marginTop: 10 }}>Loading categories...</Text>
//       </SafeAreaView>
//     );
//   }

//   /* ---------- ERROR UI ---------- */
//   if (error) {
//     return (
//       <SafeAreaView style={styles.center}>
//         <Ionicons name="alert-circle-outline" size={50} color="red" />
//         <Text style={{ marginTop: 10 }}>Something went wrong</Text>
//         <Text style={{ color: "gray", marginTop: 5 }}>{error}</Text>
//         <TouchableOpacity
//           style={styles.retryBtn}
//           onPress={() => dispatch(fetchCategories())}
//         >
//           <Text style={{ color: "#fff" }}>Retry</Text>
//         </TouchableOpacity>
//       </SafeAreaView>
//     );
//   }

//   const handleLogout = () => {

//     dispatch(logout());

//     router.replace("/");

//   };

//   /* ---------- MAIN UI ---------- */
//   return (
//     <SafeAreaView style={styles.safeArea}>
//       {/* HEADER */}
//       <View style={styles.header}>
//         {/* LEFT */}
//         <View style={styles.headerSide}>
//           <Ionicons name="menu" size={26} color="#222" />
//         </View>

//         {/* CENTER */}
//         <View style={styles.headerCenter}>
//           <Text style={styles.logo}>StoreX</Text>
//         </View>

//         {/* RIGHT */}
//         <View style={styles.headerSide}>

//           {user ? (
//             <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>

//               <Text style={{ fontWeight: "600" }}>
//                 Hi, {user?.name}
//               </Text>

//               <TouchableOpacity onPress={handleLogout}>
//                 <Ionicons name="log-out-outline" size={22} color="#6A0DAD" />
//               </TouchableOpacity>

//             </View>

//           ) : (
//             <View style={styles.authButtons}>

//               <TouchableOpacity onPress={() => router.push("/login")}>
//                 <Text style={styles.authText}>Login</Text>
//               </TouchableOpacity>

//               <TouchableOpacity onPress={() => router.push("/signup")}>
//                 <Text style={styles.authText}>Signup</Text>
//               </TouchableOpacity>

//             </View>
//           )}

//         </View>

//       </View>

//       {/* SEARCH BAR */}
//       <View style={styles.searchBar}>
//         <Ionicons name="search" size={18} color="#888" />
//         <Text style={styles.searchText}>Search products</Text>
//       </View>



//       <ScrollView ref={scrollRef} showsVerticalScrollIndicator={false}>
//         {/* CATEGORY TITLE */}
//         <View style={styles.sectionHeader}>
//           <Text style={styles.sectionTitle}>Shop by Category</Text>
//         </View>

//         {/* CATEGORY LIST */}
//         <ScrollView horizontal showsHorizontalScrollIndicator={false}>
//           {categories?.map((cat: any) => (
//             <TouchableOpacity
//               key={cat._id}
//               style={styles.categoryCard}
//               onPress={() => scrollToCategory(cat.name)}
//             >
//               <Image
//                 source={{
//                   uri:
//                     cat.image ||
//                     "https://cdn-icons-png.flaticon.com/512/263/263142.png",
//                 }}
//                 style={styles.categoryImage}
//               />
//               <Text style={styles.categoryText} numberOfLines={2}>
//                 {cat.name}
//               </Text>
//             </TouchableOpacity>
//           ))}
//         </ScrollView>

//         {/* TEMP MESSAGE UNTIL PRODUCTS API READY */}
//         {/* PRODUCTS SECTION */}

//         {/* PRODUCTS BY CATEGORY */}

//         {categories?.map((cat: any) => {

//           const filteredProducts = products?.filter(
//             (p: any) => p.categoryId?._id === cat._id
//           );
//           // console.log("Filtered Pro", filteredProducts)
//           // console.log("Category:", cat._id);
//           // console.log("Products categoryIds:", products?.map(p => p.categoryId));

//           if (!filteredProducts.length) return null;

//           return (
//             <View
//               key={cat._id}
//               onLayout={(event: LayoutChangeEvent) => {
//                 sectionPositions.current[cat.name] =
//                   event.nativeEvent.layout.y;
//               }}
//             >
//               <View style={styles.sectionHeader}>
//                 <Text style={styles.sectionTitle}>{cat.name}</Text>
//               </View>

//               <FlatList
//                 data={filteredProducts}
//                 horizontal
//                 showsHorizontalScrollIndicator={false}
//                 keyExtractor={(item) => item._id}
//                 renderItem={({ item }) => (
//                   <ProductCard item={item} />
//                 )}
//                 contentContainerStyle={{ paddingHorizontal: 16 }}
//               />
//             </View>
//           );
//         })}
//       </ScrollView>
//     </SafeAreaView>
//   );
// }

// /* ---------- STYLES ---------- */

// const styles = StyleSheet.create({
//   safeArea: {
//     flex: 1,
//     backgroundColor: "#F5F5F7",
//   },

//   center: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//   },

//   header: {
//     paddingHorizontal: 16,
//     paddingVertical: 12,
//     backgroundColor: "#fff",
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     elevation: 4,
//   },

//   headerSide: {
//     flex: 1,
//     paddingHorizontal: 16,
//   },

//   headerCenter: {
//     flex: 1,
//     alignItems: "center",
//   },
//   authButtons: {
//     flexDirection: "row",
//     justifyContent: "flex-end",
//     gap: 12,
//   },

//   authText: {
//     color: "#6A0DAD",
//     fontWeight: "600",
//   },

//   userText: {
//     textAlign: "right",
//     fontWeight: "600",
//     color: "#333",
//   },
//   logo: {
//     fontSize: 20,
//     fontWeight: "700",
//     color: "#6A0DAD",
//   },

//   searchBar: {
//     margin: 16,
//     backgroundColor: "#fff",
//     borderRadius: 12,
//     paddingVertical: 12,
//     paddingHorizontal: 14,
//     flexDirection: "row",
//     alignItems: "center",
//     gap: 8,
//     elevation: 2,
//   },

//   searchText: {
//     color: "#888",
//     fontSize: 14,
//   },

//   sectionHeader: {
//     marginHorizontal: 16,
//     marginBottom: 10,
//   },

//   sectionTitle: {
//     fontSize: 18,
//     fontWeight: "700",
//     color: "#222",
//     marginTop: 8
//   },

//   categoryCard: {
//     width: 110,
//     marginLeft: 16,
//     backgroundColor: "#fff",
//     borderRadius: 14,
//     padding: 10,
//     alignItems: "center",
//     elevation: 3,
//     marginBottom: 20,
//   },

//   categoryImage: {
//     width: 60,
//     height: 60,
//     borderRadius: 30,
//     marginBottom: 8,
//   },

//   categoryText: {
//     fontSize: 13,
//     fontWeight: "600",
//     textAlign: "center",
//     color: "#333",
//   },

//   retryBtn: {
//     marginTop: 15,
//     backgroundColor: "#6A0DAD",
//     paddingHorizontal: 20,
//     paddingVertical: 10,
//     borderRadius: 10,
//   },

//   productCard: {
//     width: 150,
//     marginLeft: 16,
//     backgroundColor: "#fff",
//     borderRadius: 12,
//     padding: 10,
//     elevation: 3,
//     marginBottom: 20,
//   },

//   productImage: {
//     width: "100%",
//     height: 100,
//     borderRadius: 10,
//     marginBottom: 8,
//   },

//   productTitle: {
//     fontSize: 14,
//     fontWeight: "600",
//     color: "#333",
//   },

//   productPrice: {
//     fontSize: 14,
//     fontWeight: "700",
//     color: "#6A0DAD",
//     marginTop: 4,
//   },
// });

import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  LayoutChangeEvent,
  ActivityIndicator,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router, useNavigation } from "expo-router";

import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "@/store/store";
import { fetchCategories } from "@/store/categorySlice";
import { fetchProducts } from "@/store/productSlice";
import ProductCard from "@/components/ProductCard";
import { logout } from "@/store/authSlice";
import { DrawerNavigationProp } from "@react-navigation/drawer";
type DrawerNav = DrawerNavigationProp<any>;

export default function HomeScreen() {
  const navigation = useNavigation<DrawerNav>();
  const dispatch = useDispatch<AppDispatch>();
  const [searchQuery, setSearchQuery] = useState("");

  const { user } = useSelector((state: RootState) => state.auth);

  const { data: categories, loading, error } = useSelector(
    (state: RootState) => state.categories
  );

  const {
    data: products,
    loading: productLoading,
    error: productError,
  } = useSelector((state: RootState) => state.products);

  const scrollRef = useRef<ScrollView>(null);
  const sectionPositions = useRef<Record<string, number>>({});

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchProducts());
  }, []);

  const scrollToCategory = (name: string) => {
    const y = sectionPositions.current[name];
    if (scrollRef.current && y !== undefined) {
      scrollRef.current.scrollTo({ y: y - 10, animated: true });
    }
  };

  /* ---------- LOADING UI ---------- */
  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" color="#6A0DAD" />
        <Text style={{ marginTop: 10 }}>Loading categories...</Text>
      </SafeAreaView>
    );
  }

  /* ---------- ERROR UI ---------- */
  if (error) {
    return (
      <SafeAreaView style={styles.center}>
        <Ionicons name="alert-circle-outline" size={50} color="red" />
        <Text style={{ marginTop: 10 }}>Something went wrong</Text>
        <Text style={{ color: "gray", marginTop: 5 }}>{error}</Text>
        <TouchableOpacity
          style={styles.retryBtn}
          onPress={() => dispatch(fetchCategories())}
        >
          <Text style={{ color: "#fff" }}>Retry</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const handleLogout = () => {
    dispatch(logout());
    router.replace("/");
  };

  /* ---------- MAIN UI ---------- */
  const filteredProducts = products?.filter((p: any) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  return (
    <SafeAreaView style={styles.safeArea}>
      {/* HEADER */}
      <View style={styles.header}>
        {/* <TouchableOpacity onPress={() => navigation.openDrawer()}>
          <Ionicons name="menu-outline" size={26} color="#333" />
        </TouchableOpacity> */}
        <TouchableOpacity onPress={() => router.push("/profile")}>
          <Ionicons name="person-circle-outline" size={28} color="#6A0DAD" />
        </TouchableOpacity>

        <Text style={styles.logo}>StoreX</Text>

        {user ? (
          <View style={styles.userBox}>
            <Text style={styles.userGreeting}>Hi,</Text>
            <Text style={styles.userName}>{user?.name}</Text>

            <TouchableOpacity onPress={handleLogout}>
              <Ionicons name="log-out-outline" size={20} color="#6A0DAD" />
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.authButtons}>
            <TouchableOpacity onPress={() => router.push("/login")}>
              <Text style={styles.authText}>Login</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.push("/signup")}>
              <Text style={styles.authText}>Signup</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* Scrollable Part */}
      <ScrollView ref={scrollRef} showsVerticalScrollIndicator={false}>
        {/* 🔥 HERO (NOW SCROLLS) */}
        <View style={styles.heroContainer}>

          <View style={styles.heroTextBox}>
            <Text style={styles.heroTitle}>Get groceries</Text>
            <Text style={styles.heroHighlight}>in 10 minutes ⚡</Text>

            <Text style={styles.heroSubtitle}>
              Fresh fruits, veggies & more
            </Text>

            <TouchableOpacity style={styles.heroButton}>
              <Text style={styles.heroButtonText}>Shop Now</Text>
            </TouchableOpacity>
          </View>

          <Image
            source={{
              uri: "https://cdn-icons-png.flaticon.com/512/2921/2921822.png",
            }}
            style={styles.heroImage}
          />
        </View>

        {/* Search Functionality */}
        <View style={styles.searchBar}>
          <Ionicons name="search" size={18} color="#888" />

          <TextInput
            placeholder="Search products..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={styles.searchInput}
          />
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categories?.map((cat: any) => (
            <TouchableOpacity
              key={cat._id}
              style={styles.categoryCard}
              onPress={() => scrollToCategory(cat.name)}
            >
              <Image
                source={{
                  uri:
                    cat.image ||
                    "https://cdn-icons-png.flaticon.com/512/263/263142.png",
                }}
                style={styles.categoryImage}
              />
              <Text style={styles.categoryText} numberOfLines={2}>
                {cat.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {searchQuery ? (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Search Results</Text>

            <FlatList
              data={filteredProducts}
              horizontal
              showsHorizontalScrollIndicator={false}
              keyExtractor={(item) => item._id}
              renderItem={({ item }) => <ProductCard item={item} />}
              contentContainerStyle={{
                paddingHorizontal: 2,
                marginTop: 10
              }}
            />
          </View>
        ) : (
          categories?.map((cat: any) => {
            const catProducts = products?.filter(
              (p: any) => p.categoryId?._id === cat._id
            );

            if (!catProducts.length) return null;

            return (
              <View
                key={cat._id}
                onLayout={(event: LayoutChangeEvent) => {
                  sectionPositions.current[cat.name] =
                    event.nativeEvent.layout.y;
                }}
              >
                <View style={styles.sectionHeader}>
                  <Text style={styles.sectionTitle}>{cat.name}</Text>
                </View>

                <FlatList
                  data={catProducts}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  keyExtractor={(item) => item._id}
                  renderItem={({ item }) => (
                    <ProductCard item={item} />
                  )}
                  contentContainerStyle={{ paddingHorizontal: 16 }}
                />
              </View>
            );
          })
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

/* ---------- STYLES ---------- */

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F5F5F7",
    paddingBottom: 0
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  header: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: "#fff",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 6,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },

  logo: {
    fontSize: 22,
    fontWeight: "800",
    color: "#6A0DAD",
    letterSpacing: 1,
    marginLeft: 40
  },

  userBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  userGreeting: {
    fontSize: 12,
    color: "#777",
  },

  userName: {
    fontWeight: "700",
    color: "#333",
  },

  authButtons: {
    flexDirection: "row",
    gap: 12,
  },

  authText: {
    color: "#6A0DAD",
    fontWeight: "600",
  },

  hero: {
    margin: 16,
    backgroundColor: "#6A0DAD",
    borderRadius: 18,
    padding: 18,
  },

  // heroTitle: {
  //   color: "#fff",
  //   fontSize: 20,
  //   fontWeight: "700",
  // },

  // heroSubtitle: {
  //   color: "#ddd",
  //   marginTop: 4,
  // },

  searchBar: {
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
    backgroundColor: "#fff",
    borderRadius: 16,
    paddingVertical: 5,
    paddingHorizontal: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    elevation: 4,
  },

  searchText: {
    color: "#888",
    fontSize: 14,
  },

  searchInput: {
    flex: 1,
    fontSize: 14,
    color: "#333",
  },

  sectionHeader: {
    marginHorizontal: 16,
    marginBottom: 10,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#111",
    marginTop: 10,
  },

  categoryCard: {
    width: 110,
    marginLeft: 16,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 12,
    alignItems: "center",
    elevation: 4,
    marginBottom: 20,
  },

  categoryImage: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginBottom: 8,
  },

  categoryText: {
    fontSize: 13,
    fontWeight: "600",
    textAlign: "center",
    color: "#444",
  },

  retryBtn: {
    marginTop: 15,
    backgroundColor: "#6A0DAD",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
  },
  heroContainer: {
    marginHorizontal: 12,
    marginTop: 14,
    backgroundColor: "#6A0DAD",
    borderRadius: 20,
    padding: 7,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    elevation: 8,
  },

  heroTextBox: {
    flex: 1,
  },

  heroTitle: {
    fontSize: 16,
    color: "#fff",
    fontWeight: "500",
  },

  heroHighlight: {
    fontSize: 22,
    fontWeight: "800",
    color: "#fff",
    marginTop: 2,
  },

  heroSubtitle: {
    color: "#ddd",
    marginTop: 6,
    fontSize: 13,
  },

  heroButton: {
    marginTop: 12,
    backgroundColor: "#fff",
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    alignSelf: "flex-start",
  },

  heroButtonText: {
    color: "#6A0DAD",
    fontWeight: "700",
    fontSize: 12,
  },

  heroImage: {
    width: 90,
    height: 90,
    resizeMode: "contain",
  },
});