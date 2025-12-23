// components/(auth)/PatientOnly.jsx
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { useUser } from "../../hooks/useUser";
import ThemedText from "../ThemedText";

const PatientOnly = ({ children }) => {
    const { userProfile, authChecked } = useUser();
    const router = useRouter();

    useEffect(() => {
        if (authChecked && userProfile && userProfile.userType !== "patient") {
            console.log("❌ User is not a patient, redirecting...");
            // Redirect doctors to consultations
            router.replace("/(dashboard)/consultations");
        }
    }, [userProfile, authChecked]);

    if (!authChecked) {
        return (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                <ActivityIndicator size="large" />
                <ThemedText>Checking authorization...</ThemedText>
            </View>
        );
    }

    if (userProfile?.userType !== "patient") {
        return (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                <ActivityIndicator size="large" />
                <ThemedText>Redirecting...</ThemedText>
            </View>
        );
    }

    return children;
};

export default PatientOnly;
