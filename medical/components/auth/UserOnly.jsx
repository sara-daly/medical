// import { useEffect } from "react";
// import { useRouter } from "expo-router";
// import { useUser } from "../../hooks/useUsers";
// import ThemeLoader from "../ThemedLoader";

// const UserOnly = ({ children }) => {
//     const { user, authChecked } = useUser();
//     const router = useRouter();

//     useEffect(() => {
//         if (authChecked && user === null) {
//             console.log("rerouting ...");
//             router.replace("/login");
//             console.log("rerouting ... DONE");
//         }
//     }, [user, authChecked]);

//     if (!authChecked || !user) {
//         return <ThemeLoader />;
//     }

//     return children;
// };

// export default UserOnly;

// components/(auth)/UserOnly.jsx
import { useEffect } from "react";
import { useRouter } from "expo-router";
import { useUser } from "../../hooks/useUser";
import { ActivityIndicator, View } from "react-native";
import ThemedText from "../ThemedText";

const UserOnly = ({ children }) => {
    const { user, authChecked } = useUser();
    const router = useRouter();

    useEffect(() => {
        if (authChecked && user === null) {
            console.log("User is not logged in, redirecting to login...");
            router.replace("/(auth)/login");
        }
    }, [user, authChecked]);

    if (!authChecked) {
        return (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                <ActivityIndicator size="large" />
                <ThemedText>Checking authentication...</ThemedText>
            </View>
        );
    }

    if (!user) {
        return (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                <ActivityIndicator size="large" />
                <ThemedText>Redirecting to login...</ThemedText>
            </View>
        );
    }

    return children;
};

export default UserOnly;
