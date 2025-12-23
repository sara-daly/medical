import { useEffect } from "react";
import { useRouter } from "expo-router";
import { useUser } from "../hooks/useUser";
import { ActivityIndicator, View } from "react-native";
import ThemedText from "../components/ThemedText";

export default function Index() {
    const { user, userProfile, authChecked } = useUser();
    const router = useRouter();

    useEffect(() => {
        if (authChecked) {
            if (user && userProfile) {
                console.log("🔄 Index - Redirecting based on user type:", userProfile.userType);

                if (userProfile.userType === "patient") {
                    router.replace("/doctors"); // Relative path
                } else if (userProfile.userType === "doctor") {
                    router.replace("/doctor-consultations"); // Relative path
                } else {
                    router.replace("/doctors");
                }
            } else {
                console.log("🔄 Index - No user, redirecting to login");
                router.replace("/login"); // Relative path
            }
        }
    }, [authChecked, user, userProfile]);

    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            <ActivityIndicator size="large" />
            <ThemedText>Loading Medical App...</ThemedText>
        </View>
    );
}
