// app/(dashboard)/index.jsx - CREATE THIS FILE
import { useEffect } from "react";
import { useRouter } from "expo-router";
import { useUser } from "../../hooks/useUser";
import { View, Text } from "react-native";

export default function DashboardIndex() {
    const router = useRouter();
    const { userProfile, authChecked } = useUser();

    useEffect(() => {
        if (authChecked && userProfile) {
            console.log("🔄 Dashboard Index: Redirecting based on user type");

            if (userProfile.userType === "patient") {
                router.replace("/(dashboard)/specialists");
            } else {
                router.replace("/(dashboard)/consultations");
            }
        }
    }, [authChecked, userProfile]);

    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#E6FFFA" }}>
            <Text>Redirecting...</Text>
        </View>
    );
}
