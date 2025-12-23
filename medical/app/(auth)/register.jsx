// import { Keyboard, StyleSheet, Text, TouchableWithoutFeedback } from "react-native";
// import { Link } from "expo-router";
// import { useState } from "react";
// import { useUser } from "../../hooks/useUser";

// // themed components
// import ThemedView from "../../components/ThemedView";
// import ThemedText from "../../components/ThemedText";
// import Spacer from "../../components/Spacer";
// import ThemedButton from "../../components/ThemedButton";
// import ThemedTextInput from "../../components/ThemedTextInput";

// const Register = () => {
//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");
//     const [firstName, setFirstName] = useState("");
//     const [lastName, setLastName] = useState("");
//     const [loading, setLoading] = useState(false);

//     const { register } = useUser();

//     const handleRegister = async () => {
//         const fullName = `${firstName} ${lastName}`;
//         if (loading) return;

//         try {
//             setLoading(true);
//             console.log("🟢 [Register Page] Starting registration");
//             // Pass userType as "patient" and specialization as "Patient"
//             await register(email, password, fullName, "patient", "Patient");
//             console.log("🟢 [Register Page] Registration completed !!");
//         } catch (error) {
//             console.log("🔴 [Register Page Error]:", error.message);
//             alert("Registration failed: " + error.message);
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
//             <ThemedView style={styles.container}>
//                 <Spacer />
//                 <ThemedText title={true} style={styles.title}>
//                     Register as Patient
//                 </ThemedText>

//                 <ThemedTextInput onChangeText={setFirstName} style={styles.textInputWidth} value={firstName} placeholder="First Name" />
//                 <Spacer height={20} />
//                 <ThemedTextInput onChangeText={setLastName} style={styles.textInputWidth} value={lastName} placeholder="Last Name" />
//                 <Spacer height={20} />

//                 <ThemedTextInput onChangeText={setEmail} value={email} style={styles.textInputWidth} keyboardType="email-address" placeholder="Enter Email" />
//                 <Spacer height={20} />

//                 <ThemedTextInput onChangeText={setPassword} value={password} secureTextEntry placeholder="Enter Password" style={styles.textInputWidth} />
//                 <Spacer height={20} />

//                 <ThemedButton onPress={handleRegister} disabled={loading}>
//                     <Text style={{ color: "#f2f2f2" }}>{loading ? "Creating Account..." : "Register"}</Text>
//                 </ThemedButton>

//                 <Spacer height={100} />

//                 <Link href="/login">
//                     <ThemedText style={{ textAlign: "center" }}>Login Instead</ThemedText>
//                 </Link>
//             </ThemedView>
//         </TouchableWithoutFeedback>
//     );
// };

// export default Register;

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

import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert, SafeAreaView, Keyboard, TouchableWithoutFeedback } from "react-native";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { useUser } from "../../hooks/useUser";

export default function RegisterScreen() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const { register } = useUser();

    const handleRegister = async () => {
        const fullName = `${firstName} ${lastName}`;
        if (loading) return;

        // Validation
        if (!firstName || !lastName || !email || !password || !confirmPassword) {
            Alert.alert("Error", "Please fill in all fields");
            return;
        }

        if (password !== confirmPassword) {
            Alert.alert("Error", "Passwords do not match");
            return;
        }

        if (password.length < 6) {
            Alert.alert("Error", "Password must be at least 6 characters");
            return;
        }

        try {
            setLoading(true);
            console.log("🟢 [Register Page] Starting registration");

            // Use your backend register function - pass userType as "patient" and specialization as "Patient"
            await register(email, password, fullName, "patient", "Patient");

            console.log("🟢 [Register Page] Registration completed !!");
            // The UserContext will automatically handle the redirect after successful registration
        } catch (error) {
            console.log("🔴 [Register Page Error]:", error.message);
            Alert.alert("Registration Failed", error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <SafeAreaView style={{ flex: 1, backgroundColor: "#E6FFFA" }}>
                <ScrollView contentContainerStyle={registerStyles.scrollContainer} keyboardShouldPersistTaps="handled">
                    <View style={registerStyles.formContainer}>
                        {/* Header */}
                        <Text style={registerStyles.title}>Register as Patient</Text>

                        {/* First Name */}
                        <Text style={registerStyles.label}>First Name</Text>
                        <TextInput style={registerStyles.input} placeholder="Enter first name" placeholderTextColor="#999" value={firstName} onChangeText={setFirstName} editable={!loading} />

                        {/* Last Name */}
                        <Text style={registerStyles.label}>Last Name</Text>
                        <TextInput style={registerStyles.input} placeholder="Enter last name" placeholderTextColor="#999" value={lastName} onChangeText={setLastName} editable={!loading} />

                        {/* Email */}
                        <Text style={registerStyles.label}>Email</Text>
                        <TextInput
                            style={registerStyles.input}
                            placeholder="Enter email"
                            placeholderTextColor="#999"
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoComplete="email"
                            editable={!loading}
                        />

                        {/* Password */}
                        <Text style={registerStyles.label}>Password</Text>
                        <TextInput
                            style={registerStyles.input}
                            placeholder="Enter password"
                            placeholderTextColor="#999"
                            secureTextEntry
                            value={password}
                            onChangeText={setPassword}
                            autoCapitalize="none"
                            autoComplete="password"
                            editable={!loading}
                        />

                        {/* Confirm Password */}
                        <Text style={registerStyles.label}>Confirm Password</Text>
                        <TextInput
                            style={registerStyles.input}
                            placeholder="Confirm password"
                            placeholderTextColor="#999"
                            secureTextEntry
                            value={confirmPassword}
                            onChangeText={setConfirmPassword}
                            autoCapitalize="none"
                            editable={!loading}
                            onSubmitEditing={handleRegister}
                        />

                        {/* Register Button */}
                        <LinearGradient colors={["#9afef2dd", "#f8bb85da"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={registerStyles.gradientButton}>
                            <TouchableOpacity style={registerStyles.registerButton} onPress={handleRegister} disabled={loading}>
                                <Text style={registerStyles.registerButtonText}>{loading ? "Creating Account..." : "Register"}</Text>
                            </TouchableOpacity>
                        </LinearGradient>

                        {/* Login Link */}
                        <TouchableOpacity style={registerStyles.loginLink} onPress={() => router.push("/login")} disabled={loading}>
                            <Text style={registerStyles.loginLinkText}>Already have an account? Login Instead</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </SafeAreaView>
        </TouchableWithoutFeedback>
    );
}

const registerStyles = StyleSheet.create({
    scrollContainer: {
        flexGrow: 1,
        backgroundColor: "#E6FFFA",
    },
    formContainer: {
        flex: 1,
        padding: 30,
        justifyContent: "center",
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#10B981",
        textAlign: "center",
        marginBottom: 40,
    },
    label: {
        fontSize: 16,
        fontWeight: "600",
        color: "#065F46",
        marginTop: 15,
        marginBottom: 8,
        marginLeft: 5,
    },
    input: {
        height: 50,
        backgroundColor: "#FFFFFF",
        borderRadius: 10,
        paddingHorizontal: 15,
        fontSize: 16,
        color: "#333",
        marginBottom: 15,
        borderWidth: 1,
        borderColor: "#CCF3E8",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 1.41,
        elevation: 2,
    },
    gradientButton: {
        borderRadius: 10,
        marginTop: 25,
        marginBottom: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
        elevation: 4,
    },
    registerButton: {
        paddingVertical: 16,
        borderRadius: 10,
        alignItems: "center",
    },
    registerButtonText: {
        color: "#FF9E67",
        fontSize: 18,
        fontWeight: "bold",
    },
    loginLink: {
        alignItems: "center",
        padding: 10,
    },
    loginLinkText: {
        color: "#10B981",
        fontSize: 16,
        fontWeight: "600",
        textAlign: "center",
    },
});
