import {
    View,
    Text,
    TextInput,
    StyleSheet,
    TouchableOpacity,
    Image,
    KeyboardAvoidingView,
    ScrollView,
    TouchableWithoutFeedback,
    Keyboard,
    Platform
} from "react-native";

import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import { loginUser } from "@/store/authSlice";
import { Alert } from "react-native";

export default function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const dispatch = useDispatch<AppDispatch>();
    const { loading } = useSelector((state: RootState) => state.auth);

    const handleLogin = async () => {

        if (!email || !password) {
            Alert.alert("Error", "Please enter email and password");
            return;
        }

        const resultAction = await dispatch(
            loginUser({ email, password })
        );

        if (loginUser.fulfilled.match(resultAction)) {

            router.replace("/");

        } else {

            Alert.alert(
                "Login Failed",
                (resultAction.payload as string) || "Invalid credentials"
            );

        }

    };

    return (

        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >

            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>

                <ScrollView
                    contentContainerStyle={{ flexGrow: 1 }}
                    keyboardShouldPersistTaps="handled"
                >

                    <View style={styles.container}>

                        <Image
                            source={{
                                uri: "https://images.unsplash.com/photo-1542838132-92c53300491e"
                            }}
                            style={styles.topImage}
                        />

                        <Text style={styles.title}>Login</Text>
                        <Text style={styles.subtitle}>Please sign in to continue</Text>

                        <View style={styles.inputCard}>

                            <Ionicons name="mail-outline" size={20} color="#777" />

                            <TextInput
                                placeholder="Email"
                                style={styles.input}
                                value={email}
                                onChangeText={setEmail}
                                keyboardType="email-address"
                            />

                        </View>

                        <View style={styles.inputCard}>

                            <Ionicons name="lock-closed-outline" size={20} color="#777" />

                            <TextInput
                                placeholder="Password"
                                secureTextEntry={!showPassword}
                                style={styles.input}
                                value={password}
                                onChangeText={setPassword}
                            />

                            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                                <Ionicons
                                    name={showPassword ? "eye-outline" : "eye-off-outline"}
                                    size={20}
                                    color="#777"
                                />
                            </TouchableOpacity>

                        </View>

                        <TouchableOpacity>
                            <Text style={styles.forgot}>FORGOT</Text>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={handleLogin}>

                            <LinearGradient
                                colors={["#ff3b3b", "#ff0000"]}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={styles.loginBtn}
                            >

                                <Text style={styles.loginText}>Sign In →</Text>

                            </LinearGradient>

                        </TouchableOpacity>

                        <View style={styles.bottomText}>

                            <Text>Don't have an account? </Text>

                            <TouchableOpacity onPress={() => router.push("/signup")}>
                                <Text style={styles.link}>Sign up</Text>
                            </TouchableOpacity>

                        </View>

                    </View>

                </ScrollView>

            </TouchableWithoutFeedback>

        </KeyboardAvoidingView>

    );

}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#f4f4f4",
        padding: 25,
        justifyContent: "center"
    },

    topImage: {
        width: "100%",
        height: 150,
        borderRadius: 25,
        marginBottom: 20
    },

    title: {
        fontSize: 30,
        fontWeight: "700"
    },

    subtitle: {
        color: "#777",
        marginBottom: 25
    },

    inputCard: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#fff",
        padding: 15,
        borderRadius: 15,
        marginBottom: 15,

        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 5
    },

    input: {
        flex: 1,
        marginLeft: 10
    },

    forgot: {
        alignSelf: "flex-end",
        color: "green",
        marginBottom: 20
    },

    loginBtn: {
        padding: 16,
        borderRadius: 30,
        alignItems: "center",

        shadowColor: "#ff0000",
        shadowOpacity: 0.4,
        shadowRadius: 10,
        elevation: 10
    },

    loginText: {
        color: "#fff",
        fontWeight: "700",
        fontSize: 16
    },

    bottomText: {
        flexDirection: "row",
        justifyContent: "center",
        marginTop: 25
    },

    link: {
        color: "green",
        fontWeight: "600"
    }

});