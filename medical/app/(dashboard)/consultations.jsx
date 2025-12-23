

import { StyleSheet, FlatList, TouchableOpacity, ActivityIndicator, RefreshControl, View, Text } from "react-native";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { useUser } from "../../hooks/useUser";
import { databases, DATABASE_ID, COLLECTIONS, Query } from "../../lib/appwrite";
import { Ionicons } from "@expo/vector-icons";
import ThemedTabBar from '../../components/ThemedLogo'
import PatientOnly from "../../components/auth/PatientOnly";

import GradientBackHeader from "../../components/GradientBackHeader";
const Consultations = () => {
    const [consultations, setConsultations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState(null);
    const router = useRouter();
    const { userProfile, logout, authChecked } = useUser();

    useEffect(() => {
        if (authChecked && userProfile) {
            loadConsultations();
        }
    }, [userProfile, authChecked]);

    // **دالة loadConsultations المُعدَّلة (باستخدام Appwrite Query)**
    const loadConsultations = async () => {
        if (!userProfile) {
            setError("No user profile available");
            setLoading(false);
            return;
        }

        try {
            console.log("🔄 Loading consultations for patient:", userProfile.$id);

            // 🚀 استخدام Appwrite Query للتصفية والترتيب على جانب الخادم
            const response = await databases.listDocuments(DATABASE_ID, COLLECTIONS.CONSULTATIONS, [
                // تصفية حسب patientId
                Query.equal("patientId", userProfile.$id),
                // الترتيب حسب وقت الإنشاء (الأحدث أولاً)
                Query.orderDesc("$createdAt"),
            ]);

            console.log("✅ Found consultations for this patient via Query:", response.documents.length);

            setConsultations(response.documents);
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
        console.log("Opening consultation:", consultation.$id);
        router.push({
            pathname: "/(dashboard)/chat",
            params: {
                consultationId: consultation.$id,
                doctorName: consultation.doctorName,
                patientName: consultation.patientName,
            },
        });
    };

    const startNewConsultation = () => {
        router.push("/(dashboard)/doctors");
    };

    // الدوال المساعدة (تم الحفاظ عليها)
    const getStatusColor = (status) => {
        switch (status) {
            case "pending":
                return "#FF9500";
            case "in-progress":
                return "#007AFF";
            case "completed":
                return "#34C759";
            default:
                return "#8E8E93";
        }
    };

    const getStatusText = (status) => {
        switch (status) {
            case "pending":
                return "Waiting for Doctor";
            case "in-progress":
                return "In Progress";
            case "completed":
                return "Completed";
            default:
                return status;
        }
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString() + " at " + date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    };

    // **دالة عرض عنصر القائمة (باستخدام View و Text و TouchableOpacity)**
    const renderConsultationItem = ({ item }) => (
        <TouchableOpacity style={styles.consultationCard} onPress={() => openConsultation(item)}>
            <View style={styles.consultationHeader}>
                <Text style={styles.doctorName}>Dr. {item.doctorName}</Text>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
                    <Text style={styles.statusText}>{getStatusText(item.status)}</Text>
                </View>
            </View>

            <Text style={styles.symptoms} numberOfLines={2}>
                {item.symptoms}
            </Text>

            <View style={styles.footer}>
                <Text style={styles.timestamp}>{formatDate(item.$createdAt)}</Text>
                <Text style={styles.viewChat}>View Chat →</Text>
            </View>
        </TouchableOpacity>
    );

    // --- العرض الشرطي ---

    if (!authChecked) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator size="large" />
                <Text style={styles.loadingText}>Checking authentication...</Text>
            </View>
        );
    }

    if (userProfile?.userType !== "patient") {
        return (
            <View style={styles.centered}>
                <Text style={styles.errorText}>Access Denied</Text>
                <Text style={styles.errorSubtext}>This page is for patients only.</Text>
                <TouchableOpacity onPress={() => router.push("/(dashboard)/doctor-consultations")} style={[styles.button, styles.backButton]}>
                    <Text style={styles.buttonText}>Go to Doctor Consultations</Text>
                </TouchableOpacity>
            </View>
        );
    }

    if (loading && !refreshing) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator size="large" />
                <Text style={styles.loadingText}>Loading your consultations...</Text>
            </View>
        );
    }

    // **العرض الرئيسي**
    return (
        <PatientOnly>
            <GradientBackHeader/>
            <View style={styles.container}>
                {/* Spacer - تم استبداله بـ View */}
                <View style={{ height: 20 }} />

                <Text style={styles.heading}>My Consultations ({consultations.length})</Text>

                {error && (
                    <View style={styles.errorBanner}>
                        <Text style={styles.errorText}>{error}</Text>
                        <TouchableOpacity onPress={loadConsultations} style={[styles.button, styles.retryButton]}>
                            <Text style={styles.buttonText}>Retry</Text>
                        </TouchableOpacity>
                    </View>
                )}

                <View style={styles.debugInfo}>
                    <Text style={styles.debugText}>
                        Patient: {userProfile?.name} (ID: {userProfile?.$id?.slice(-8)})
                    </Text>
                    <TouchableOpacity onPress={loadConsultations} style={[styles.button, styles.debugButton]}>
                        <Text style={styles.buttonText}>Refresh Consultations</Text>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity onPress={startNewConsultation} style={[styles.button, styles.newConsultationButton]}>
                    <Text style={styles.buttonText}>Start New Consultation</Text>
                </TouchableOpacity>

                <FlatList
                    data={consultations}
                    keyExtractor={(item) => item.$id}
                    renderItem={renderConsultationItem}
                    refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
                    style={styles.list}
                    ListEmptyComponent={
                        <View style={styles.emptyState}>
                            <Ionicons name="chatbubbles-outline" size={80} color="#ccc" />
                            <Text style={styles.emptyText}>No consultations yet.</Text>
                            <Text style={styles.emptySubtext}>Start your first consultation by selecting a doctor from the list.</Text>
                            <TouchableOpacity onPress={startNewConsultation} style={[styles.button, styles.retryButton]}>
                                <Text style={styles.buttonText}>Find Doctors</Text>
                            </TouchableOpacity>
                        </View>
                    }
                />

                {/* <TouchableOpacity onPress={logout} style={[styles.button, styles.logoutButton]}>
                    <Text style={styles.buttonText}>Logout</Text>
                </TouchableOpacity> */}
            </View>
            {/* <ThemedTabBar/> */}
        </PatientOnly>
    );
};

export default Consultations;


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff", // افتراض الخلفية بيضاء
        paddingHorizontal: 16,
    },
    centered: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },
    // زر موحد (للتنسيق بدلاً من ThemedButton)
    button: {
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 8,
        alignItems: "center",
    },
    buttonText: {
        color: "white",
        fontWeight: "bold",
        fontSize: 16,
    },
    loadingText: {
        marginTop: 8,
        color: "#666",
    },
    heading: {
        fontWeight: "bold",
        textAlign: "center",
        fontSize: 22,
        marginBottom: 20,
        color: "#000",
        marginTop: 20, // إضافة مسافة علوية
    },
    debugInfo: {
        marginBottom: 16,
        padding: 12,
        backgroundColor: "#f0f0f0", // خلفية فاتحة
        borderRadius: 8,
        borderWidth: 1,
        borderColor: "#eee",
        alignItems: "flex-start",
    },
    debugText: {
        fontSize: 12,
        opacity: 0.8,
        marginBottom: 8,
        color: "#333",
    },
    debugButton: {
        backgroundColor: "#FF9500",
        marginTop: 8,
    },
    newConsultationButton: {
        backgroundColor: "#2ecc71", // أخضر للتأكيد
        marginBottom: 20,
    },
    list: {
        flex: 1,
    },
    consultationCard: {
        padding: 16,
        marginBottom: 15,
        borderRadius: 12,
        backgroundColor: "#f9f9f9",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 3,
    },
    consultationHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
        marginBottom: 8,
    },
    doctorName: {
        fontSize: 18,
        fontWeight: "bold",
        flex: 1,
        marginRight: 12,
        color: "#000",
    },
    statusBadge: {
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 15,
    },
    statusText: {
        color: "white",
        fontSize: 12,
        fontWeight: "bold",
    },
    symptoms: {
        fontSize: 14,
        color: "#666",
        marginBottom: 12,
        lineHeight: 20,
    },
    footer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        borderTopWidth: 1,
        borderTopColor: "#eee",
        paddingTop: 8,
        marginTop: 4,
    },
    timestamp: {
        fontSize: 12,
        color: "#999",
    },
    viewChat: {
        fontSize: 12,
        color: "#f28d8b", // لون مشابه لزر الإرسال
        fontWeight: "bold",
    },
    emptyState: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 30,
        minHeight: 300,
    },
    emptyText: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 12,
        textAlign: "center",
        color: "#333",
    },
    emptySubtext: {
        fontSize: 14,
        color: "#666",
        textAlign: "center",
        marginBottom: 20,
        lineHeight: 20,
    },
    errorBanner: {
        backgroundColor: "#ffeded",
        padding: 12,
        borderRadius: 8,
        marginBottom: 16,
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#ffdddd",
    },
    errorText: {
        color: "#FF3B30",
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 8,
    },
    errorSubtext: {
        fontSize: 14,
        color: "#666",
        textAlign: "center",
        marginBottom: 16,
    },
    retryButton: {
        marginTop: 10,
        backgroundColor: "#FF3B30",
    },
    backButton: {
        marginTop: 16,
        backgroundColor: "#007AFF",
    },
    logoutButton: {
        marginTop: 20,
        backgroundColor: "#8E8E93",
        marginBottom: 30,
    },
});
