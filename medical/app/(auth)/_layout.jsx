// import { Stack } from "expo-router";
// import GuestOnly from "../../components/auth/GuestOnly";

// export default function AuthLayout() {
//     return (
//         <GuestOnly>
//             <Stack screenOptions={{ headerShown: false }} initialRouteName="splash">
//                 <Stack.Screen name="splash" />
//                 <Stack.Screen name="login" />
//                 <Stack.Screen name="register" />
//             </Stack>
//         </GuestOnly>
//     );
// }

// app/(auth)/_layout.jsx
// import { Stack } from "expo-router";
// import GuestOnly from "../../components/auth/GuestOnly";

// export default function AuthLayout() {
//     return (
//         <GuestOnly>
//             <Stack
//                 screenOptions={{
//                     headerShown: false,
//                     animation: "fade",
//                 }}
//             >
//                 <Stack.Screen name="splash" />
//                 <Stack.Screen name="login" />
//                 <Stack.Screen name="register" />
//             </Stack>
//         </GuestOnly>
//     );
// }

// app/(auth)/_layout.jsx
import { Stack } from "expo-router";

export default function AuthLayout() {
    return (
        <Stack
            screenOptions={{
                headerShown: false,
                animation: "fade",
            }}
        >
            <Stack.Screen name="splash" />
            <Stack.Screen name="login" />
            <Stack.Screen name="register" />
            <Stack.Screen name="index1" />
        </Stack>
    );
}
