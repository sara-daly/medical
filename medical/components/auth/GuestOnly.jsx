import { useRouter, usePathname } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { useUser } from "../../hooks/useUser";
import ThemedText from "../ThemedText";

const GuestOnly = ({ children }) => {
    const { user, userProfile, authChecked } = useUser();
    const router = useRouter();

    useEffect(() => {
        if (authChecked && user !== null && userProfile) {
            console.log("User is already logged in, redirecting to appropriate dashboard...");
            // Redirect based on user type
            if (userProfile.userType === "patient") {
                router.replace("/doctors");
            } else {
                router.replace("/doctor-consultations");
            }
        }
    }, [user, authChecked, userProfile]);

    if (!authChecked) {
        return (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                <ActivityIndicator size="large" />
                <ThemedText>Checking authentication...</ThemedText>
            </View>
        );
    }

    if (user) {
        return (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                <ActivityIndicator size="large" />
                <ThemedText>Redirecting...</ThemedText>
            </View>
        );
    }

    return children;
};

export default GuestOnly;

// // components/auth/GuestOnly.jsx
// import { useUser } from "../../hooks/useUser";
// import { useRouter, usePathname } from "expo-router";
// import { useEffect } from "react";

// export default function GuestOnly({ children }) {
//     const { user, userProfile, authChecked } = useUser();
//     const router = useRouter();
//     const pathname = usePathname();

//     useEffect(() => {
//         // Only redirect if we're not on the splash screen and auth is checked
//         if (authChecked && user && userProfile && !pathname.includes("splash")) {
//             if (userProfile.userType === "patient") {
//                 router.replace("/(dashboard)/doctors");
//             } else {
//                 router.replace("/(dashboard)/consultations");
//             }
//         }
//     }, [authChecked, user, userProfile, pathname]);

//     // Show children while checking auth or if user is not logged in
//     return children;
// }
