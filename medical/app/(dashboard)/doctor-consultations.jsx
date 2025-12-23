// import { StyleSheet, FlatList, TouchableOpacity, ActivityIndicator, RefreshControl, Alert } from "react-native";
// import { useRouter } from "expo-router";
// import { useEffect, useState } from "react";
// import { useUser } from "../../hooks/useUser";
// import { databases, DATABASE_ID, COLLECTIONS, Query } from "../../lib/appwrite";

// import ThemedText from "../../components/ThemedText";
// import ThemedView from "../../components/ThemedView";
// import Spacer from "../../components/Spacer";
// import ThemedButton from "../../components/ThemedButton";
// import DoctorOnly from "../../components/auth/DoctorOnly";

// const DoctorConsultations = () => {
//     console.log("🔄 DoctorConsultations - Current user profile:", userProfile);
//     console.log("🔄 DoctorConsultations - User type:", userProfile?.userType);
//     console.log("🔄 DoctorConsultations - Auth checked:", authChecked);

//     const [consultations, setConsultations] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [refreshing, setRefreshing] = useState(false);
//     const [error, setError] = useState(null);
//     const router = useRouter();
//     const { userProfile, logout, authChecked } = useUser();

//     useEffect(() => {
//         console.log("🔄 DoctorConsultations - User profile:", userProfile);

//         if (authChecked && userProfile && userProfile.userlype === "doctor") {
//             console.log("🔍 Doctor ID:", userProfile.$id);
//             loadConsultations();
//         }
//     }, [userProfile, authChecked]);

//     const loadConsultations = async () => {
//         if (!userProfile) {
//             console.error("❌ No user profile available");
//             setError("No user profile available");
//             setLoading(false);
//             return;
//         }

//         try {
//             console.log("🔄 Loading consultations for doctor:", userProfile.$id);

//             // Get all consultations
//             const response = await databases.listDocuments(DATABASE_ID, COLLECTIONS.CONSULTATIONS);
//             console.log("🔍 All consultations in database:", response.documents.length);

//             // Filter consultations where this doctor is involved
//             const doctorConsultations = response.documents.filter((consultation) => consultation.doctorId === userProfile.$id);

//             console.log("✅ Found consultations for this doctor:", doctorConsultations.length);

//             // Log each consultation for debugging
//             doctorConsultations.forEach((consultation, index) => {
//                 console.log(`📋 Consultation ${index + 1}:`, {
//                     id: consultation.$id,
//                     patientName: consultation.patientName,
//                     doctorId: consultation.doctorId,
//                     symptoms: consultation.symptoms?.substring(0, 50) + "...",
//                     status: consultation.status,
//                 });
//             });

//             // Sort by creation date (newest first)
//             const sortedConsultations = doctorConsultations.sort((a, b) => new Date(b.$createdAt) - new Date(a.$createdAt));

//             setConsultations(sortedConsultations);
//             setError(null);
//         } catch (error) {
//             console.error("❌ Failed to load consultations:", error);
//             console.error("Error details:", error.message, error.code);
//             setError("Failed to load consultations: " + error.message);
//         } finally {
//             setLoading(false);
//             setRefreshing(false);
//         }
//     };

//     const onRefresh = () => {
//         setRefreshing(true);
//         loadConsultations();
//     };

//     const openConsultation = (consultation) => {
//         console.log("🔄 Opening consultation:", consultation.$id);
//         router.push({
//             pathname: "/(dashboard)/chat",
//             params: {
//                 consultationId: consultation.$id,
//                 patientName: consultation.patientName,
//             },
//         });
//     };

//     const handleLogout = async () => {
//         Alert.alert("Logout", "Are you sure you want to logout?", [
//             {
//                 text: "Cancel",
//                 style: "cancel",
//             },
//             {
//                 text: "Logout",
//                 onPress: async () => {
//                     console.log("🔄 Doctor initiating logout...");
//                     await logout();
//                     console.log("✅ Doctor logout completed");
//                     // The logout function should handle redirecting to login
//                 },
//             },
//         ]);
//     };

//     const getStatusColor = (status) => {
//         switch (status) {
//             case "pending":
//                 return "#FF9500";
//             case "in-progress":
//                 return "#007AFF";
//             case "completed":
//                 return "#34C759";
//             default:
//                 return "#8E8E93";
//         }
//     };

//     const getStatusText = (status) => {
//         switch (status) {
//             case "pending":
//                 return "New Consultation";
//             case "in-progress":
//                 return "In Progress";
//             case "completed":
//                 return "Completed";
//             default:
//                 return status;
//         }
//     };

//     const formatDate = (dateString) => {
//         const date = new Date(dateString);
//         return (
//             date.toLocaleDateString() +
//             " at " +
//             date.toLocaleTimeString([], {
//                 hour: "2-digit",
//                 minute: "2-digit",
//             })
//         );
//     };

//     const renderConsultationItem = ({ item }) => (
//         <TouchableOpacity style={styles.consultationCard} onPress={() => openConsultation(item)}>
//             <ThemedView style={styles.consultationHeader}>
//                 <ThemedText style={styles.patientName}>{item.patientName}</ThemedText>
//                 <ThemedView style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
//                     <ThemedText style={styles.statusText}>{getStatusText(item.status)}</ThemedText>
//                 </ThemedView>
//             </ThemedView>

//             <ThemedText style={styles.symptoms} numberOfLines={2}>
//                 {item.symptoms}
//             </ThemedText>

//             <ThemedView style={styles.footer}>
//                 <ThemedText style={styles.timestamp}>{formatDate(item.$createdAt)}</ThemedText>
//                 <ThemedText style={styles.viewChat}>View Chat →</ThemedText>
//             </ThemedView>
//         </TouchableOpacity>
//     );

//     if (!authChecked) {
//         return (
//             <ThemedView style={styles.centered} safe={true}>
//                 <ActivityIndicator size="large" />
//                 <ThemedText>Checking authentication...</ThemedText>
//             </ThemedView>
//         );
//     }

//     if (loading && !refreshing) {
//         return (
//             <ThemedView style={styles.centered} safe={true}>
//                 <ActivityIndicator size="large" />
//                 <ThemedText>Loading patient consultations...</ThemedText>
//             </ThemedView>
//         );
//     }

//     return (
//         <DoctorOnly>
//             <ThemedView style={styles.container} safe={true}>
//                 {/* Header Section */}
//                 <ThemedView style={styles.header}>
//                     <ThemedText title={true} style={styles.heading}>
//                         Patient Consultations ({consultations.length})
//                     </ThemedText>
//                     <ThemedText style={styles.welcomeText}>Welcome, Dr. {userProfile?.name}</ThemedText>
//                 </ThemedView>

//                 {error && (
//                     <ThemedView style={styles.errorBanner}>
//                         <ThemedText style={styles.errorText}>{error}</ThemedText>
//                         <ThemedButton onPress={loadConsultations} style={styles.retryButton}>
//                             <ThemedText>Retry</ThemedText>
//                         </ThemedButton>
//                     </ThemedView>
//                 )}

//                 <ThemedView style={styles.debugInfo}>
//                     <ThemedText style={styles.debugText}>Doctor ID: {userProfile?.$id?.slice(-8)}</ThemedText>
//                     <ThemedButton onPress={loadConsultations} style={styles.refreshButton}>
//                         <ThemedText>Refresh List</ThemedText>
//                     </ThemedButton>
//                 </ThemedView>

//                 {/* Consultations List */}
//                 <FlatList
//                     data={consultations}
//                     keyExtractor={(item) => item.$id}
//                     renderItem={renderConsultationItem}
//                     refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
//                     style={styles.list}
//                     contentContainerStyle={consultations.length === 0 ? styles.emptyListContent : styles.listContent}
//                     ListEmptyComponent={
//                         <ThemedView style={styles.emptyState}>
//                             <ThemedText style={styles.emptyText}>No consultations yet.</ThemedText>
//                             <ThemedText style={styles.emptySubtext}>When patients start consultations with you, they will appear here.</ThemedText>
//                         </ThemedView>
//                     }
//                 />

//                 {/* Logout Section */}
//                 <ThemedView style={styles.footerSection}>
//                     <ThemedButton onPress={handleLogout} style={styles.logoutButton}>
//                         <ThemedText style={styles.logoutButtonText}>Logout</ThemedText>
//                     </ThemedButton>
//                 </ThemedView>
//             </ThemedView>
//         </DoctorOnly>
//     );
// };

// export default DoctorConsultations;

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         padding: 16,
//     },
//     header: {
//         marginBottom: 20,
//         alignItems: "center",
//     },
//     heading: {
//         fontWeight: "bold",
//         textAlign: "center",
//         fontSize: 22,
//         marginBottom: 8,
//     },
//     welcomeText: {
//         fontSize: 16,
//         opacity: 0.8,
//         textAlign: "center",
//     },
//     centered: {
//         flex: 1,
//         justifyContent: "center",
//         alignItems: "center",
//         padding: 20,
//     },
//     debugInfo: {
//         marginBottom: 16,
//         padding: 12,
//         backgroundColor: "rgba(255,255,255,0.05)",
//         borderRadius: 8,
//         flexDirection: "row",
//         justifyContent: "space-between",
//         alignItems: "center",
//     },
//     debugText: {
//         fontSize: 12,
//         opacity: 0.7,
//     },
//     refreshButton: {
//         backgroundColor: "#FF9500",
//         paddingHorizontal: 12,
//         paddingVertical: 6,
//     },
//     list: {
//         flex: 1,
//     },
//     listContent: {
//         paddingBottom: 16,
//     },
//     emptyListContent: {
//         flexGrow: 1,
//         justifyContent: "center",
//     },
//     consultationCard: {
//         padding: 16,
//         marginBottom: 12,
//         borderRadius: 8,
//         backgroundColor: "rgba(255,255,255,0.1)",
//     },
//     consultationHeader: {
//         flexDirection: "row",
//         justifyContent: "space-between",
//         alignItems: "flex-start",
//         marginBottom: 8,
//     },
//     patientName: {
//         fontSize: 16,
//         fontWeight: "bold",
//         flex: 1,
//         marginRight: 12,
//     },
//     statusBadge: {
//         paddingHorizontal: 8,
//         paddingVertical: 4,
//         borderRadius: 12,
//     },
//     statusText: {
//         color: "white",
//         fontSize: 12,
//         fontWeight: "bold",
//     },
//     symptoms: {
//         fontSize: 14,
//         opacity: 0.8,
//         marginBottom: 12,
//         lineHeight: 20,
//     },
//     footer: {
//         flexDirection: "row",
//         justifyContent: "space-between",
//         alignItems: "center",
//     },
//     timestamp: {
//         fontSize: 12,
//         opacity: 0.6,
//     },
//     viewChat: {
//         fontSize: 12,
//         color: "#007AFF",
//         fontWeight: "bold",
//     },
//     emptyState: {
//         flex: 1,
//         justifyContent: "center",
//         alignItems: "center",
//         padding: 20,
//     },
//     emptyText: {
//         fontSize: 16,
//         fontWeight: "bold",
//         marginBottom: 12,
//         textAlign: "center",
//     },
//     emptySubtext: {
//         fontSize: 14,
//         opacity: 0.7,
//         textAlign: "center",
//         marginBottom: 20,
//         lineHeight: 20,
//     },
//     errorBanner: {
//         backgroundColor: "rgba(255,59,48,0.1)",
//         padding: 12,
//         borderRadius: 8,
//         marginBottom: 16,
//         alignItems: "center",
//     },
//     errorText: {
//         color: "#FF3B30",
//         textAlign: "center",
//         marginBottom: 8,
//     },
//     retryButton: {
//         marginTop: 10,
//     },
//     footerSection: {
//         marginTop: 20,
//         paddingTop: 16,
//         borderTopWidth: 1,
//         borderTopColor: "rgba(255,255,255,0.1)",
//     },
//     logoutButton: {
//         backgroundColor: "#FF3B30",
//         paddingVertical: 12,
//     },
//     logoutButtonText: {
//         color: "#FFFFFF",
//         fontWeight: "bold",
//         textAlign: "center",
//     },
// });

// app/(dashboard)/doctor-consultations.jsx
// import { StyleSheet, FlatList, TouchableOpacity, ActivityIndicator, RefreshControl, Alert } from "react-native";
// import { useRouter } from "expo-router";
// import { useEffect, useState } from "react";
// import { useUser } from "../../hooks/useUser";
// import { databases, DATABASE_ID, COLLECTIONS, Query } from "../../lib/appwrite";

// import ThemedText from "../../components/ThemedText";
// import ThemedView from "../../components/ThemedView";
// import Spacer from "../../components/Spacer";
// import ThemedButton from "../../components/ThemedButton";
// import DoctorOnly from "../../components/auth/DoctorOnly";
// import ThemedTabBar from '../../components/ThemedTabBar'
// import GradientBackHeader from "../../components/GradientBackHeader";

// const DoctorConsultations = () => {
//     const [consultations, setConsultations] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [refreshing, setRefreshing] = useState(false);
//     const [error, setError] = useState(null);
//     const router = useRouter();
//     const { userProfile, logout, authChecked } = useUser();

//     useEffect(() => {
//         console.log("🔄 DoctorConsultations - User profile:", userProfile);

//         if (authChecked && userProfile && userProfile.userType === "doctor") {
//             console.log("🔍 Doctor ID:", userProfile.$id);
//             loadConsultations();
//         }
//     }, [userProfile, authChecked]);

//     const loadConsultations = async () => {
//         if (!userProfile) {
//             console.error("❌ No user profile available");
//             setError("No user profile available");
//             setLoading(false);
//             return;
//         }

//         try {
//             console.log("🔄 Loading consultations for doctor:", userProfile.$id);

//             // Get all consultations
//             const response = await databases.listDocuments(DATABASE_ID, COLLECTIONS.CONSULTATIONS);
//             console.log("🔍 All consultations in database:", response.documents.length);

//             // Filter consultations where this doctor is involved
//             const doctorConsultations = response.documents.filter((consultation) => consultation.doctorId === userProfile.$id);

//             console.log("✅ Found consultations for this doctor:", doctorConsultations.length);

//             // Sort by creation date (newest first)
//             const sortedConsultations = doctorConsultations.sort((a, b) => new Date(b.$createdAt) - new Date(a.$createdAt));

//             setConsultations(sortedConsultations);
//             setError(null);
//         } catch (error) {
//             console.error("❌ Failed to load consultations:", error);
//             console.error("Error details:", error.message, error.code);
//             setError("Failed to load consultations: " + error.message);
//         } finally {
//             setLoading(false);
//             setRefreshing(false);
//         }
//     };

//     const onRefresh = () => {
//         setRefreshing(true);
//         loadConsultations();
//     };

//     const openConsultation = (consultation) => {
//         console.log("🔄 Opening consultation:", consultation.$id);
//         router.push({
//             pathname: "/(dashboard)/chat",
//             params: {
//                 consultationId: consultation.$id,
//                 patientName: consultation.patientName,
//             },
//         });
//     };

//     const getStatusColor = (status) => {
//         switch (status) {
//             case "pending":
//                 return "#FF9500";
//             case "in-progress":
//                 return "#007AFF";
//             case "completed":
//                 return "#34C759";
//             default:
//                 return "#8E8E93";
//         }
//     };

//     const getStatusText = (status) => {
//         switch (status) {
//             case "pending":
//                 return "New Consultation";
//             case "in-progress":
//                 return "In Progress";
//             case "completed":
//                 return "Completed";
//             default:
//                 return status;
//         }
//     };

//     const renderConsultationItem = ({ item }) => (
//         <TouchableOpacity style={styles.consultationCard} onPress={() => openConsultation(item)}>
//             <ThemedView style={styles.consultationHeader}>
//                 <ThemedText style={styles.patientName}>{item.patientName}</ThemedText>
//                 <ThemedView style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
//                     <ThemedText style={styles.statusText}>{getStatusText(item.status)}</ThemedText>
//                 </ThemedView>
//             </ThemedView>
//             <ThemedText style={styles.symptoms} numberOfLines={2}>
//                 {item.symptoms}
//             </ThemedText>
//             <ThemedView style={styles.footer}>
//                 <ThemedText style={styles.timestamp}>{new Date(item.$createdAt).toLocaleDateString()}</ThemedText>
//                 <ThemedText style={styles.viewChat}>View Chat →</ThemedText>
//             </ThemedView>
//         </TouchableOpacity>
//     );

//     if (!authChecked || loading) {
//         return (
//             <ThemedView style={styles.centered} safe={true}>
//                 <ActivityIndicator size="large" />
//                 <ThemedText>Loading consultations...</ThemedText>
//             </ThemedView>
//         );
//     }

//     return (
//         <DoctorOnly>
//             <GradientBackHeader/>
//             <ThemedView style={styles.container} safe={true}>
//                 <ThemedText title={true} style={styles.heading}>
//                     Patient Consultations ({consultations.length})
//                 </ThemedText>

//                 {error && (
//                     <ThemedView style={styles.errorBanner}>
//                         <ThemedText style={styles.errorText}>{error}</ThemedText>
//                         <ThemedButton onPress={loadConsultations} style={styles.retryButton}>
//                             <ThemedText>Retry</ThemedText>
//                         </ThemedButton>
//                     </ThemedView>
//                 )}

//                 <FlatList
//                     data={consultations}
//                     keyExtractor={(item) => item.$id}
//                     renderItem={renderConsultationItem}
//                     refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
//                     style={styles.list}
//                     ListEmptyComponent={
//                         <ThemedView style={styles.emptyState}>
//                             <ThemedText style={styles.emptyText}>No consultations yet.</ThemedText>
//                             <ThemedText style={styles.emptySubtext}>When patients start consultations with you, they will appear here.</ThemedText>
//                         </ThemedView>
//                     }
//                 />

//                 <ThemedButton onPress={logout} style={styles.logoutButton}>
//                     <ThemedText>Logout</ThemedText>
//                 </ThemedButton>
//             </ThemedView>
//             <ThemedTabBar/>
//         </DoctorOnly>
//     );
// };

// export default DoctorConsultations;

// const styles = StyleSheet.create({
//     container: { flex: 1, padding: 16 },
//     centered: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
//     heading: { fontWeight: "bold", textAlign: "center", fontSize: 18, marginBottom: 20 },
//     list: { flex: 1 },
//     consultationCard: { padding: 16, marginBottom: 12, borderRadius: 8, backgroundColor: "rgba(255,255,255,0.1)" },
//     consultationHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 },
//     patientName: { fontSize: 16, fontWeight: "bold", flex: 1, marginRight: 12 },
//     statusBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
//     statusText: { color: "white", fontSize: 12, fontWeight: "bold" },
//     symptoms: { fontSize: 14, opacity: 0.8, marginBottom: 12, lineHeight: 20 },
//     footer: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
//     timestamp: { fontSize: 12, opacity: 0.6 },
//     viewChat: { fontSize: 12, color: "#007AFF", fontWeight: "bold" },
//     emptyState: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
//     emptyText: { fontSize: 16, fontWeight: "bold", marginBottom: 12, textAlign: "center" },
//     emptySubtext: { fontSize: 14, opacity: 0.7, textAlign: "center", marginBottom: 20, lineHeight: 20 },
//     errorBanner: { backgroundColor: "rgba(255,59,48,0.1)", padding: 12, borderRadius: 8, marginBottom: 16, alignItems: "center" },
//     errorText: { color: "#FF3B30", textAlign: "center", marginBottom: 8 },
//     retryButton: { marginTop: 10 },
// });




import { StyleSheet, FlatList, TouchableOpacity, ActivityIndicator, RefreshControl, Alert } from "react-native";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { useUser } from "../../hooks/useUser";
import { databases, DATABASE_ID, COLLECTIONS, Query } from "../../lib/appwrite";
import { Ionicons } from "@expo/vector-icons"; // 🚨 تم إضافة استيراد الأيقونات

import ThemedText from "../../components/ThemedText";
import ThemedView from "../../components/ThemedView";
import Spacer from "../../components/Spacer";
import ThemedButton from "../../components/ThemedButton";
import DoctorOnly from "../../components/auth/DoctorOnly";
import ThemedTabBar from '../../components/ThemedTabBar'
import ThemedHeader from "../../components/ThemedHeader";
// import ThemedHeader from "../../components/ThemedHeader";

const DoctorConsultations = () => {
    const [consultations, setConsultations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState(null);
    const router = useRouter();
    const { userProfile, logout, authChecked } = useUser();

    useEffect(() => {
        if (authChecked && userProfile && userProfile.userType === "doctor") {
            loadConsultations();
        }
    }, [userProfile, authChecked]);

    const loadConsultations = async () => {
        if (!userProfile) {
            setLoading(false);
            return;
        }

        try {
            const response = await databases.listDocuments(DATABASE_ID, COLLECTIONS.CONSULTATIONS);
            
            // 💡 استخدام Query لتسريع التصفية (يجب أن يكون لديك فهرس على doctorId في Appwrite)
            // إذا لم يكن الفلترة في Appwrite متاحة، نعتمد على الفلترة المحلية (كما في كودك الأصلي)
            const doctorConsultations = response.documents.filter((consultation) => consultation.doctorId === userProfile.$id);

            const sortedConsultations = doctorConsultations.sort((a, b) => new Date(b.$createdAt) - new Date(a.$createdAt));

            setConsultations(sortedConsultations);
            setError(null);
        } catch (error) {
            console.error("❌ Failed to load consultations:", error);
            setError("Failed to load consultations: " + error.message);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    const onRefresh = () => {
        setRefreshing(true);
        loadConsultations();
    };

    const openConsultation = (consultation) => {
        router.push({
            pathname: "/(dashboard)/chat",
            params: {
                consultationId: consultation.$id,
                patientName: consultation.patientName,
            },
        });
    };

    const getStatusColor = (status) => {
        switch (status) {
            case "active": // تم تغيير 'in-progress' إلى 'active' ليتناسب مع البيانات
            case "in-progress":
                return "#10B981"; // أخضر فاتح
            case "pending":
                return "#FF9E67"; // برتقالي
            case "completed":
                return "#3B82F6"; // أزرق
            default:
                return "#6B7280"; // رمادي
        }
    };

    const getStatusText = (status) => {
        switch (status) {
            case "active":
                return "Active Chat";
            case "pending":
                return "New Request";
            case "in-progress":
                return "In Progress";
            case "completed":
                return "Concluded";
            default:
                return status;
        }
    };

    const renderConsultationItem = ({ item }) => (
        <TouchableOpacity style={styles.consultationCard} onPress={() => openConsultation(item)}>
            {/* أيقونة جانبية */}
            <Ionicons name="person-circle-outline" size={30} color="#10B981" style={styles.cardIcon} />

            <ThemedView style={styles.infoContainer}>
                {/* رأس البطاقة */}
                <ThemedView style={styles.consultationHeader}>
                    <ThemedText style={styles.patientName}>{item.patientName}</ThemedText>
                    <ThemedView style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
                        <ThemedText style={styles.statusText}>{getStatusText(item.status)}</ThemedText>
                    </ThemedView>
                </ThemedView>

                {/* الأعراض (محتوى البطاقة) */}
                <ThemedText style={styles.symptoms} numberOfLines={2}>
                    {item.symptoms || "Patient has not provided symptoms yet."}
                </ThemedText>

                {/* تذييل البطاقة */}
                <ThemedView style={styles.footer}>
                    <ThemedText style={styles.timestamp}>
                        <Ionicons name="time-outline" size={12} color="#6B7280" /> {new Date(item.$createdAt).toLocaleDateString()}
                    </ThemedText>
                    <ThemedText style={styles.viewChat}>
                        Open Chat <Ionicons name="arrow-forward-outline" size={14} color="#3B82F6" />
                    </ThemedText>
                </ThemedView>
            </ThemedView>
        </TouchableOpacity>
    );

    if (!authChecked || loading) {
        return (
            <ThemedView style={styles.centered} safe={true}>
                <ActivityIndicator size="large" color="#10B981" />
                <ThemedText style={{ color: '#10B981', marginTop: 10 }}>Loading consultations...</ThemedText>
            </ThemedView>
        );
    }

    return (
        <DoctorOnly>
            {/* <GradientBackHeader/> */}

            <ThemedHeader/>
            <ThemedView style={styles.container} safe={true}>
                <ThemedText style={styles.pageTitle}>
                    My Consultations
                </ThemedText>
                <ThemedText style={styles.subHeading}>
                    You have **{consultations.length}** active conversations.
                </ThemedText>

                {error && (
                    <ThemedView style={styles.errorBanner}>
                        <ThemedText style={styles.errorText}>{error}</ThemedText>
                        <ThemedButton onPress={loadConsultations} style={styles.retryButton}>
                            <ThemedText style={{ color: 'white', fontWeight: 'bold' }}>Retry</ThemedText>
                        </ThemedButton>
                    </ThemedView>
                )}

                <FlatList
                    data={consultations}
                    keyExtractor={(item) => item.$id}
                    renderItem={renderConsultationItem}
                    refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#10B981" colors={["#10B981"]} />}
                    style={styles.list}
                    contentContainerStyle={styles.listContent}
                    ListEmptyComponent={
                        <ThemedView style={styles.emptyState}>
                            <Ionicons name="chatbox-outline" size={50} color="#FF9E67" />
                            <ThemedText style={styles.emptyText}>No new consultations yet.</ThemedText>
                            <ThemedText style={styles.emptySubtext}>When patients start a chat, you'll see them here.</ThemedText>
                        </ThemedView>
                    }
                />

                {/* <ThemedButton onPress={logout} style={styles.logoutButton}>
                    <Ionicons name="log-out-outline" size={20} color="white" />
                    <ThemedText style={{ color: 'white', fontWeight: 'bold', marginLeft: 5 }}>Logout</ThemedText>
                </ThemedButton> */}
            </ThemedView>
            <ThemedTabBar/>
        </DoctorOnly>
    );
};

export default DoctorConsultations;
// 🚨 التعديلات تمت هنا:
const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#E6FFFA' }, 
    centered: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20, backgroundColor: '#E6FFFA' },
    
    pageTitle: { 
        fontWeight: "bold", 
        fontSize: 24, 
        marginTop: 10,
        marginBottom: 5,
        textAlign: "center", 
        color: "#065F46" // لون غامق للموضوع
    },
    subHeading: { 
        fontSize: 14, 
        marginBottom: 20, 
        textAlign: "center", 
        color: "#6B7280" 
    },

    list: { flex: 1, paddingHorizontal: 16 },
    listContent: { paddingBottom: 100 }, // لتوفير مساحة للـ TabBar والـ Logout Button

    consultationCard: { 
        flexDirection: 'row', // لعرض الأيقونة جانباً
        alignItems: 'center',
        padding: 15, 
        marginBottom: 15, 
        borderRadius: 15, 
        backgroundColor: "white", 
        // Shadow/Elevation لتحسين المظهر ثلاثي الأبعاد
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 5,
    },
    cardIcon: {
        marginRight: 15,
        alignSelf: 'flex-start',
    },
    infoContainer: {
        flex: 1,
        backgroundColor: 'transparent', // مهم لإلغاء تأثير ThemedView
    },
    consultationHeader: { 
        flexDirection: "row", 
        justifyContent: "space-between", 
        alignItems: "center", 
        marginBottom: 5,
        backgroundColor: 'transparent',
    },
    patientName: { 
        fontSize: 16, 
        fontWeight: "bold", 
        flex: 1, 
        marginRight: 12,
        color: "#065F46",
    },
    statusBadge: { 
        paddingHorizontal: 10, 
        paddingVertical: 5, 
        borderRadius: 15,
    },
    statusText: { 
        color: "white", 
        fontSize: 11, 
        fontWeight: "bold" 
    },
    symptoms: { 
        fontSize: 13, 
        color: "#6B7280", 
        marginBottom: 10, 
        lineHeight: 18 
    },
    footer: { 
        flexDirection: "row", 
        justifyContent: "space-between", 
        alignItems: "center",
        marginTop: 5,
        backgroundColor: 'transparent',
    },
    timestamp: { 
        fontSize: 12, 
        color: "#6B7280",
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5
    },
    viewChat: { 
        fontSize: 12, 
        color: "#3B82F6", 
        fontWeight: "bold",
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5
    },
    emptyState: { 
        justifyContent: "center", 
        alignItems: "center", 
        padding: 40, 
        marginTop: 50,
        backgroundColor: 'transparent',
    },
    emptyText: { 
        fontSize: 18, 
        fontWeight: "bold", 
        marginTop: 15,
        color: "#FF9E67"
    },
    emptySubtext: { 
        fontSize: 14, 
        color: "#6B7280", 
        textAlign: "center", 
        marginTop: 5
    },
    errorBanner: { 
        backgroundColor: "rgba(255,107,107,0.1)", 
        padding: 15, 
        borderRadius: 10, 
        marginHorizontal: 16,
        marginBottom: 16, 
        alignItems: "center" 
    },
    errorText: { 
        color: "#FF3B30", 
        textAlign: "center", 
        marginBottom: 10,
        fontWeight: '500' 
    },
    retryButton: { 
        marginTop: 10,
        backgroundColor: '#FF3B30', // لون أحمر مناسب
    },
    logoutButton: {
        position: 'absolute',
        bottom: 70, // فوق الـ TabBar
        alignSelf: 'center',
        backgroundColor: '#FF6B6B', // لون خروج قوي
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 25,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        zIndex: 10, // للتأكد من ظهوره فوق العناصر الأخرى
    }
});