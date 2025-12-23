// import { Keyboard, StyleSheet, Text, TouchableWithoutFeedback, TouchableOpacity, View } from "react-native";
// import { Link, useRouter } from "expo-router";
// import { useState } from "react";
// import { useUser } from "../../hooks/useUser";

// // themed components
// import ThemedView from "../../components/ThemedView";
// import ThemedText from "../../components/ThemedText";
// import ThemedButton from "../../components/ThemedButton";
// import ThemedTextInput from "../../components/ThemedTextInput";
// import Spacer from "../../components/Spacer";

// const Login = () => {
//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");
//     const [loading, setLoading] = useState(false);
//     const router = useRouter();

//     const { login, user, userProfile } = useUser();

//     // If user is already logged in, redirect immediately
//     if (user && userProfile) {
//         if (userProfile.userType === "patient") {
//             router.replace("/(dashboard)/doctors");
//         } else {
//             router.replace("/(dashboard)/consultations");
//         }
//         return null;
//     }

//     const handleSubmit = async () => {
//         if (loading) return;

//         try {
//             setLoading(true);
//             console.log("🔄 Attempting login...");
//             const result = await login(email, password);

//             if (result && result.success) {
//                 console.log("✅ Login successful, user type:", result.profile.userType);

//                 if (result.profile.userType === "patient") {
//                     router.replace("/doctors"); // Relative path
//                 } else {
//                     router.replace("/doctor-consultations"); // Relative path
//                 }
//             }
//         } catch (error) {
//             console.log("🔴 Login error:", error.message);
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
//             <ThemedView style={styles.container}>
//                 <Spacer />
//                 <ThemedText title={true} style={styles.title}>
//                     Login to Medical App
//                 </ThemedText>

//                 <ThemedTextInput onChangeText={setEmail} value={email} keyboardType="email-address" placeholder="Enter Email" style={styles.textInputWidth} />
//                 <Spacer height={20} />

//                 <ThemedTextInput onChangeText={setPassword} value={password} secureTextEntry placeholder="Enter Password" style={styles.textInputWidth} />
//                 <Spacer height={20} />

//                 <ThemedButton onPress={handleSubmit} disabled={loading}>
//                     <Text style={{ color: "#f2f2f2" }}>{loading ? "Logging in..." : "Login"}</Text>
//                 </ThemedButton>

//                 <Spacer height={100} />

//                 <Link href="/register">
//                     <ThemedText style={{ textAlign: "center" }}>Register as Patient</ThemedText>
//                 </Link>
//             </ThemedView>
//         </TouchableWithoutFeedback>
//     );
// };

// export default Login;

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         justifyContent: "center",
//         alignItems: "center",
//     },
//     title: {
//         textAlign: "center",
//         fontSize: 18,
//         marginBottom: 30,
//     },
//     textInputWidth: {
//         width: "80%",
//     },
// });

// app/(auth)/login.jsx - FINAL INTEGRATED VERSION
import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Image, Alert, SafeAreaView, Keyboard, TouchableWithoutFeedback } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useUser } from "../../hooks/useUser";

// Use your actual image imports
import doctorImage from "../../assets/doctor (2).png";
import patientImage from "../../assets/patient.png";
import logo from "../../assets/logo.png";

export default function LoginScreen() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [selectedUserType, setSelectedUserType] = useState(null); // For UI only

    const { login, user, userProfile, authChecked } = useUser();

    // If user is already logged in, redirect immediately
    if (authChecked && user && userProfile) {
        if (userProfile.userType === "patient") {
            router.replace("/(dashboard)/doctors");
        } else {
            router.replace("/(dashboard)/consultations");
        }
        return null;
    }

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert("Error", "Please fill in all fields");
            return;
        }

        try {
            setLoading(true);
            console.log("🔄 Attempting login...");

            // Call your backend login function - it will determine user type automatically
            const result = await login(email, password);

            if (result && result.success) {
                console.log("✅ Login successful, user type:", result.profile.userType);

                // Redirect based on actual user type from database
                if (result.profile.userType === "patient") {
                    router.replace("/(dashboard)/home");
                } else {
                    router.replace("/(dashboard)/consultations");
                }
            }
        } catch (error) {
            console.log("🔴 Login error:", error.message);
            Alert.alert("Login Failed", error.message || "Please check your credentials");
        } finally {
            setLoading(false);
        }
    };

    // Show loading while checking auth
    if (!authChecked) {
        return (
            <SafeAreaView style={{ flex: 1, backgroundColor: "#E6FFFA", justifyContent: "center", alignItems: "center" }}>
                <Text>Loading...</Text>
            </SafeAreaView>
        );
    }

    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <SafeAreaView style={{ flex: 1, backgroundColor: "#E6FFFA" }}>
                <ScrollView contentContainerStyle={loginStyles.scrollContainer} keyboardShouldPersistTaps="handled">
                    {/* Informational User Type Selection - Visual Only */}
                    <View style={loginStyles.typeSelectionContainer}>
                        {/* <Text style={loginStyles.selectionTitle}>I am a:</Text> */}
                        <Image source={logo} style={loginStyles.logo} />

                        {/* Doctor Card - Visual Only */}
                        <TouchableOpacity
                            style={[loginStyles.userTypeCard, selectedUserType === "doctor" && loginStyles.selectedCard]}
                            onPress={() => setSelectedUserType("doctor")}
                            disabled={loading}
                        >
                            <Image source={doctorImage} style={loginStyles.userTypeImage} resizeMode="" />
                            <Text style={[loginStyles.userTypeText, selectedUserType === "doctor" && loginStyles.selectedText]}>Doctor</Text>
                        </TouchableOpacity>

                        {/* Patient Card - Visual Only */}
                        <TouchableOpacity
                            style={[loginStyles.userTypeCard, selectedUserType === "patient" && loginStyles.selectedCard]}
                            onPress={() => setSelectedUserType("patient")}
                            disabled={loading}
                        >
                            <Image source={patientImage} style={loginStyles.userTypeImage} resizeMode="" />
                            <Text style={[loginStyles.userTypeText, selectedUserType === "patient" && loginStyles.selectedText]}>Patient</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Login Form */}
                    <View style={loginStyles.formContainer}>
                        <TextInput
                            style={loginStyles.input}
                            placeholder="Email"
                            placeholderTextColor="#999"
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoComplete="email"
                            editable={!loading}
                        />

                        <TextInput
                            style={loginStyles.input}
                            placeholder="Password"
                            placeholderTextColor="#999"
                            secureTextEntry
                            value={password}
                            onChangeText={setPassword}
                            autoCapitalize="none"
                            autoComplete="password"
                            editable={!loading}
                            onSubmitEditing={handleLogin}
                        />

                        <LinearGradient colors={["#9afef2dd", "#f8bb85da"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={loginStyles.gradientButton}>
                            <TouchableOpacity style={loginStyles.continueButton} onPress={handleLogin} disabled={loading}>
                                <Text style={loginStyles.continueButtonText}>{loading ? "Logging in..." : "Continue"}</Text>
                            </TouchableOpacity>
                        </LinearGradient>

                        <TouchableOpacity style={loginStyles.forgotPasswordButton} disabled={loading}>
                            <Text style={loginStyles.forgotPasswordText}>Forgot password?</Text>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={() => router.push("/register")} disabled={loading}>
                            <Text style={loginStyles.createAccountText}>Create account</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </SafeAreaView>
        </TouchableWithoutFeedback>
    );
}

const loginStyles = StyleSheet.create({
    logo: {
        width: 125,
        height: 125,
    },
    scrollContainer: {
        flexGrow: 1,
        backgroundColor: "#E6FFFA",
        justifyContent: "center",
        paddingVertical: 20,
    },
    typeSelectionContainer: {
        alignItems: "center",
        paddingHorizontal: 30,
        paddingVertical: 20,
    },
    selectionTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#065F46",
        marginBottom: 20,
        textAlign: "center",
    },
    userTypeCard: {
        alignItems: "center",
        justifyContent: "center",
        width: "80%",
        height: 120,
        borderRadius: 15,
        backgroundColor: "white",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
        borderWidth: 3,
        borderColor: "transparent",
        marginVertical: 10,
        padding: 15,
    },
    selectedCard: {
        backgroundColor: "#10B981",
        borderColor: "#059669",
        transform: [{ scale: 1.05 }],
    },
    userTypeImage: {
        width: 80,
        height: 80,
        marginBottom: 10,
        borderRadius:50,
    },
    userTypeText: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#333",
    },
    selectedText: {
        color: "white",
    },
    formContainer: {
        paddingHorizontal: 30,
        paddingBottom: 20,
        paddingTop: 10,
    },
    input: {
        height: 50,
        backgroundColor: "white",
        borderRadius: 10,
        paddingHorizontal: 15,
        fontSize: 16,
        color: "#333",
        marginVertical: 10,
        borderWidth: 1,
        borderColor: "#CCF3E8",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 1,
        elevation: 2,
    },
    gradientButton: {
        borderRadius: 10,
        marginVertical: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
        elevation: 4,
    },
    continueButton: {
        paddingVertical: 15,
        borderRadius: 10,
        alignItems: "center",
    },
    continueButtonText: {
        color: "#FF9E67",
        fontSize: 18,
        fontWeight: "bold",
    },
    forgotPasswordButton: {
        alignItems: "center",
        marginVertical: 10,
    },
    forgotPasswordText: {
        textAlign: "center",
        color: "#999",
        fontSize: 14,
        textDecorationLine: "underline",
    },
    createAccountText: {
        textAlign: "center",
        color: "#10B981",
        fontSize: 16,
        fontWeight: "bold",
        marginTop: 10,
    },
});
