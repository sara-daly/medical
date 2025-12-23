// import { useRouter } from "expo-router";
// import { useEffect } from "react";
// import { ActivityIndicator, View } from "react-native";
// import { useUser } from "../../hooks/useUser";
// import ThemedText from "../ThemedText";

// const DoctorOnly = ({ children }) => {
//     const { userProfile, authChecked } = useUser();
//     const router = useRouter();

//     useEffect(() => {
//         if (authChecked && userProfile && userProfile.userType !== "doctor") {
//             console.log("❌ User is not a doctor, redirecting...");
//             // Redirect patients to doctors list
//             router.replace("/(dashboard)/doctors");
//         }
//     }, [userProfile, authChecked]);

//     if (!authChecked) {
//         return (
//             <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
//                 <ActivityIndicator size="large" />
//                 <ThemedText>Checking authorization...</ThemedText>
//             </View>
//         );
//     }

//     if (userProfile?.userType !== "doctor") {
//         return (
//             <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
//                 <ActivityIndicator size="large" />
//                 <ThemedText>Redirecting...</ThemedText>
//             </View>
//         );
//     }

//     return children;
// };

// export default DoctorOnly;

import { useRouter } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { useUser } from "../../hooks/useUser";
import ThemedText from "../ThemedText";

const DoctorOnly = ({ children }) => {
    const { userProfile, authChecked } = useUser();
    const router = useRouter();

    useEffect(() => {
        if (authChecked) {
            console.log("🔍 DoctorOnly - Auth checked, user profile:", userProfile);

            if (!userProfile) {
                console.log("❌ No user profile, redirecting to login");
                router.replace("/(auth)/login");
            } else if (userProfile.userType !== "doctor") {
                console.log("❌ User is not a doctor, redirecting to patient page");
                // Redirect to patient's doctors list
                router.replace("/(dashboard)/doctors");
            }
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

    if (!userProfile) {
        return (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                <ActivityIndicator size="large" />
                <ThemedText>Loading user profile...</ThemedText>
            </View>
        );
    }

    if (userProfile.userType !== "doctor") {
        return (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                <ActivityIndicator size="large" />
                <ThemedText>Redirecting to patient interface...</ThemedText>
            </View>
        );
    }

    return children;
};

export default DoctorOnly;
