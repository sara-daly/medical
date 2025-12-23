// // import React, { useEffect } from "react";
// // import { View, Image, StyleSheet, ActivityIndicator } from "react-native";
// // import { LinearGradient } from "expo-linear-gradient";
// // import { useRouter } from "expo-router";
// // import logo from "../../assets/logo.png";

// // export default function SplashScreen() {
// //     const router = useRouter();

// //     useEffect(() => {
// //         const timer = setTimeout(() => {
// //             const isLoggedIn = false;

// //             if (isLoggedIn) {
// //                 router.replace("/home");
// //             } else {
// //                 router.replace("/");
// //             }
// //         }, 2000);
// //         return () => clearTimeout(timer);
// //     }, []);

// //     return (
// //         <LinearGradient colors={["#CCF3E8", "#E6FFFA"]} style={splashStyles.container}>
// //             <Image source={logo} style={splashStyles.logo} resizeMode="contain" />

// //             {/* <ActivityIndicator size="large" color="#FF9E67" style={{ marginTop: 20 }} /> */}
// //         </LinearGradient>
// //     );
// // }

// // const splashStyles = StyleSheet.create({
// //     container: {
// //         flex: 1,
// //         justifyContent: "center",
// //         alignItems: "center",
// //     },
// //     logo: {
// //         width: 300,
// //         height: 300,
// //     },
// // });

// // app/(auth)/splash.jsx
// // import React, { useEffect } from "react";
// // import { View, Image, StyleSheet } from "react-native";
// // import { LinearGradient } from "expo-linear-gradient";
// // import { useRouter } from "expo-router";
// // import { useUser } from "../../hooks/useUser";

// // export default function SplashScreen() {
// //     const router = useRouter();
// //     const { user, userProfile, authChecked } = useUser();

// //     useEffect(() => {
// //         if (!authChecked) return;

// //         const timer = setTimeout(() => {
// //             if (user && userProfile) {
// //                 // User is logged in - redirect to appropriate dashboard
// //                 if (userProfile.userType === "patient") {
// //                     router.replace("/(dashboard)/doctors");
// //                 } else {
// //                     router.replace("/(dashboard)/consultations");
// //                 }
// //             } else {
// //                 // User is not logged in - go to login
// //                 router.replace("/(auth)/login");
// //             }
// //         }, 2000);

// //         return () => clearTimeout(timer);
// //     }, [authChecked, user, userProfile]);

// //     return (
// //         <LinearGradient colors={["#CCF3E8", "#E6FFFA"]} style={splashStyles.container}>
// //             <Image source={require("../../assets/logo.png")} style={splashStyles.logo} resizeMode="contain" />
// //         </LinearGradient>
// //     );
// // }

// // const splashStyles = StyleSheet.create({
// //     container: {
// //         flex: 1,
// //         justifyContent: "center",
// //         alignItems: "center",
// //     },
// //     logo: {
// //         width: 300,
// //         height: 300,
// //     },
// // });

// // app/(auth)/splash.jsx
// import React, { useEffect } from "react";
// import { View, Image, StyleSheet } from "react-native";
// import { LinearGradient } from "expo-linear-gradient";
// import { useRouter } from "expo-router";
// import { useUser } from "../../hooks/useUser";

// export default function SplashScreen() {
//     const router = useRouter();
//     const { user, userProfile, authChecked } = useUser();

//     useEffect(() => {
//         if (!authChecked) return;

//         const timer = setTimeout(() => {
//             if (user && userProfile) {
//                 // User is logged in - redirect to dashboard
//                 router.replace("/(dashboard)");
//             } else {
//                 // User is not logged in - go to login
//                 router.replace("/login");
//             }
//         }, 2000);

//         return () => clearTimeout(timer);
//     }, [authChecked, user, userProfile]);

//     // Show loading if auth isn't checked yet
//     if (!authChecked) {
//         return (
//             <LinearGradient colors={["#CCF3E8", "#E6FFFA"]} style={splashStyles.container}>
//                 <Image source={require("../../assets/logo.png")} style={splashStyles.logo} resizeMode="contain" />
//                 <Text>Checking authentication...</Text>
//             </LinearGradient>
//         );
//     }

//     return (
//         <LinearGradient colors={["#CCF3E8", "#E6FFFA"]} style={splashStyles.container}>
//             <Image source={require("../../assets/logo.png")} style={splashStyles.logo} resizeMode="contain" />
//         </LinearGradient>
//     );
// }

// const splashStyles = StyleSheet.create({
//     container: {
//         flex: 1,
//         justifyContent: "center",
//         alignItems: "center",
//     },
//     logo: {
//         width: 300,
//         height: 300,
//     },
// });
// /app/(auth)/splash.jsx
// /app/(auth)/splash.jsx

import React, { useEffect } from "react";
import { View, Image, StyleSheet, Text } from "react-native"; 
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useUser } from "../../hooks/useUser";

const APP_LOGO_PATH = require("../../assets/logo.png"); 
const SPLASH_DURATION = 2000; // 2 ثانية

export default function SplashScreen() {
    const router = useRouter();
    const { user, userProfile, authChecked } = useUser();

    useEffect(() => {
        // 💡 لا نعتمد على authChecked هنا لمنع التكرار وبدء المؤقت فوراً
        
        const timer = setTimeout(() => {
            console.log("SplashScreen timer finished. Redirecting to /(dashboard)/index1...");
            
            // 💡 التعديل على المسار لضمان أن التوجيه صحيح
            router.replace("/index1"); 
            
        }, SPLASH_DURATION); 

        // دالة التنظيف
        return () => clearTimeout(timer);
        
    }, []); // 💡 مصفوفة الاعتمادية فارغة: لتشغيل الدالة مرة واحدة فقط عند تحميل المكون

    // العرض
    return (
        <LinearGradient 
            colors={["#CCF3E8", "#E6FFFA"]} 
            style={splashStyles.container}
        >
            <Image 
                source={APP_LOGO_PATH} 
                style={splashStyles.logo} 
                resizeMode="contain" 
            />
            
            {/* عرض نص التحميل فقط إذا لم يتم فحص المصادقة بعد */}
            {!authChecked && (
                <Text style={splashStyles.loadingText}>Checking authentication...</Text>
            )}
        </LinearGradient>
    );
}

const splashStyles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    logo: {
        width: 300,
        height: 300,
    },
    loadingText: {
        marginTop: 20,
        fontSize: 16,
        color: '#333',
    }
});