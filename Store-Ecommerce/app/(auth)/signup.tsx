import {
    View,
    Text,
    TextInput,
    StyleSheet,
    TouchableOpacity,
    KeyboardAvoidingView,
    ScrollView,
    TouchableWithoutFeedback,
    Keyboard,
    Platform,
    Alert
} from "react-native";

import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useDispatch } from "react-redux";
import { registerUser } from "@/store/authSlice";
import { AppDispatch } from "@/store/store";
import { router } from "expo-router";

export default function Signup() {

    const dispatch = useDispatch<AppDispatch>();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [pincode, setPincode] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [termsAccepted, setTermsAccepted] = useState(false);

    const handleSignup = async () => {

        if (!name || !email || !password || !phone || !address || !pincode) {
            Alert.alert("Error", "Please fill required fields");
            return;
        }

        if (!termsAccepted) {
            Alert.alert("Error", "Please accept Terms & Conditions");
            return;
        }

        const resultAction = await dispatch(
            registerUser({
                name,
                email,
                password,
                phone,
                address,
                pincode
            })
        );

        if (registerUser.fulfilled.match(resultAction)) {

            Alert.alert(
                "Success",
                "Account created successfully",
                [
                    {
                        text: "Login",
                        onPress: () => router.replace("/login")
                    }
                ]
            );

        } else {

            Alert.alert(
                "Signup Failed",
                (resultAction.payload as string) || "Something went wrong"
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

                        <Text style={styles.title}>Create Account</Text>
                        <Text style={styles.subtitle}>Please sign up to continue</Text>

                        {/* NAME */}

                        <View style={styles.inputCard}>
                            <Ionicons name="person-outline" size={20} color="#777" />

                            <TextInput
                                placeholder="Full Name"
                                style={styles.input}
                                value={name}
                                onChangeText={setName}
                            />
                        </View>

                        {/* EMAIL */}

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

                        {/* PASSWORD */}

                        <View style={styles.inputCard}>
                            <Ionicons name="lock-closed-outline" size={20} color="#777" />

                            <TextInput
                                placeholder="Password"
                                secureTextEntry={!showPassword}
                                style={styles.input}
                                value={password}
                                onChangeText={setPassword}
                            />

                            <TouchableOpacity
                                onPress={() => setShowPassword(!showPassword)}
                            >
                                <Ionicons
                                    name={showPassword ? "eye-outline" : "eye-off-outline"}
                                    size={20}
                                    color="#777"
                                />
                            </TouchableOpacity>
                        </View>

                        {/* PHONE */}

                        <View style={styles.inputCard}>
                            <Ionicons name="call-outline" size={20} color="#777" />

                            <TextInput
                                placeholder="Phone (optional)"
                                style={styles.input}
                                value={phone}
                                onChangeText={setPhone}
                                keyboardType="phone-pad"
                            />
                        </View>

                        {/* ADDRESS */}

                        <View style={styles.inputCard}>
                            <Ionicons name="location-outline" size={20} color="#777" />

                            <TextInput
                                placeholder="Address (optional)"
                                style={styles.input}
                                value={address}
                                onChangeText={setAddress}
                            />
                        </View>

                        {/* PINCODE */}

                        <View style={styles.inputCard}>
                            <Ionicons name="pin-outline" size={20} color="#777" />

                            <TextInput
                                placeholder="Pincode"
                                style={styles.input}
                                value={pincode}
                                onChangeText={setPincode}
                                keyboardType="number-pad"
                            />
                        </View>

                        {/* TERMS */}

                        <TouchableOpacity
                            style={styles.termsRow}
                            onPress={() => setTermsAccepted(!termsAccepted)}
                        >
                            <Ionicons
                                name={termsAccepted ? "checkbox" : "square-outline"}
                                size={22}
                                color="#ff0000"
                            />

                            <Text style={{ marginLeft: 10 }}>
                                I agree to Terms & Conditions
                            </Text>
                        </TouchableOpacity>

                        {/* SIGNUP BUTTON */}

                        <TouchableOpacity onPress={handleSignup}>

                            <LinearGradient
                                colors={["#ff3b3b", "#ff0000"]}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={styles.signupBtn}
                            >

                                <Text style={styles.signupText}>Sign Up →</Text>

                            </LinearGradient>

                        </TouchableOpacity>

                        {/* LOGIN LINK */}

                        <View style={styles.bottomText}>

                            <Text>Already have an account? </Text>

                            <TouchableOpacity onPress={() => router.push("/login")}>
                                <Text style={styles.link}>Sign in</Text>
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

    termsRow: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 20
    },

    signupBtn: {
        padding: 16,
        borderRadius: 30,
        alignItems: "center",

        shadowColor: "#ff0000",
        shadowOpacity: 0.4,
        shadowRadius: 10,
        elevation: 10
    },

    signupText: {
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