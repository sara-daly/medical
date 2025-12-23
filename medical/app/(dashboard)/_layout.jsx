// import { Stack, useRouter, useSegments } from "expo-router";
// import { useUser } from "../../hooks/useUser";
// import { useEffect } from "react";
// import { View, Text } from "react-native";

// export default function DashboardLayout() {
//     const { user, userProfile, authChecked } = useUser();
//     const router = useRouter();
//     const segments = useSegments();

//     useEffect(() => {
//         if (!authChecked) return;

//         // If no user, redirect to auth
//         if (!user || !userProfile) {
//             router.replace("/(auth)/splash");
//             return;
//         }

//         // If we're at the dashboard root, redirect based on user type
//         const inDashboardRoot = segments.length === 1 && segments[0] === "(dashboard)";

//         if (inDashboardRoot) {
//             console.log("🔄 Dashboard layout - User type:", userProfile.userType);
//             if (userProfile.userType === "patient") {
//                 // console.log("🔄 Redirecting patient to doctors list");
//                 // router.replace("/(dashboard)/doctors");
//                 console.log("🔄 Redirecting patient to specialists");
//                 router.replace("/(dashboard)/specialists"); // Redirect to categories first
//             } else {
//                 console.log("🔄 Redirecting doctor to consultations");
//                 router.replace("/(dashboard)/consultations");
//             }
//         }
//     }, [authChecked, user, userProfile, segments]);

//     // Show loading while checking auth
//     if (!authChecked) {
//         return (
//             <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#E6FFFA" }}>
//                 <Text>Loading dashboard...</Text>
//             </View>
//         );
//     }

//     // If no user, don't render dashboard (will redirect)
//     if (!user || !userProfile) {
//         return (
//             <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#E6FFFA" }}>
//                 <Text>Redirecting to login...</Text>
//             </View>
//         );
//     }

//     return (
//         <Stack screenOptions={{ headerShown: false }}>
//             <Stack.Screen name="specialists" />
//             {/* <Stack.Screen name="doctors" /> */}
//             <Stack.Screen name="doctors/[specialtyId]" />
//             <Stack.Screen name="consultations" />
//             <Stack.Screen name="chat" />
//             {/* <Stack.Screen name="symptoms" /> */}
//             {/* Remove any extra screens causing warnings */}
//         </Stack>
//     );
// }




// app/(dashboard)/_layout.jsx
// app/(dashboard)/_layout.jsx

// app/(dashboard)/_layout.jsx

import { Stack, useRouter, useSegments } from "expo-router";
import { useUser } from "../../hooks/useUser";
import { useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";


export default function DashboardLayout() {
    const { user, userProfile, authChecked } = useUser();
    const router = useRouter();
    const segments = useSegments();

    useEffect(() => {
        if (!authChecked) return;

        // 1. منطق إعادة التوجيه إلى المصادقة إذا لم يكن المستخدم مسجلاً
        if (!user || !userProfile) {
            console.log("🚫 User not authenticated. Redirecting to splash.");
            router.replace("/(auth)/splash");
            return;
        }

        // 2. منطق إعادة التوجيه الافتراضي
        // إذا كان المستخدم يحاول الوصول إلى /dashboard مباشرة، نوجهه إلى الصفحة الرئيسية (index1)
        const inDashboardRoot = segments.length === 1 && segments[0] === "(dashboard)";

        if (inDashboardRoot) {
            console.log("🔄 Dashboard root accessed. Redirecting to index1.");
     
            router.replace("/(dashboard)/home"); 
        }
        
    }, [authChecked, user, userProfile, segments]);

    // عرض التحميل/إعادة التوجيه
    if (!authChecked || !user || !userProfile) {
        return (
            <View style={styles.loadingContainer}>
                <Text style={styles.loadingText}>Loading dashboard...</Text>
            </View>
        );
    }

  
    return (
        <Stack 
            screenOptions={{ 
                headerShown: false, // إخفاء الهيدر الافتراضي في جميع الشاشات
                animation: "slide_from_right", // يمكنك اختيار نوع التحريك المفضل
            }}
        >
            {/* جميع الشاشات */}
            {/* <Stack.Screen name="index1" /> */}
            <Stack.Screen name="home" />
            <Stack.Screen name="doctors" />
            <Stack.Screen name="consultations" />
            <Stack.Screen name="specialists" />
            <Stack.Screen name="doctors/[specialtyId]" />
            <Stack.Screen name="chat" />
            <Stack.Screen name="doctor-consultations" />
            
        </Stack>
    );
}

const styles = StyleSheet.create({
    loadingContainer: {
        flex: 1, 
        justifyContent: "center", 
        alignItems: "center", 
        backgroundColor: "#E6FFFA",
    },
    loadingText: {
        fontSize: 16,
        color: '#333',
    }
});