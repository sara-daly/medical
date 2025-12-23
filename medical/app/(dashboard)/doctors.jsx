

// // app/(dashboard)/doctors.jsx
// import React, { useState, useEffect } from "react";
// import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, SafeAreaView, ActivityIndicator, RefreshControl, Alert } from "react-native";
// import { useRouter } from "expo-router";
// import { Ionicons } from "@expo/vector-icons";
// import { useUser } from "../../hooks/useUser";
// import { databases, DATABASE_ID, COLLECTIONS, ID } from "../../lib/appwrite";
// import PatientOnly from "../../components/auth/PatientOnly";
// import Spacer from "../../components/Spacer";
// import ThemedTabBar from "../../components/ThemedTabBar";
// import GradientBackHeader from "../../components/GradientBackHeader";

// const DoctorCard = ({ doctor, onBook, isLoading }) => {
//     const defaultImage = require("../../assets/doctor.png");

//     return (
//         <View style={doctorStyles.cardContainer}>
//             <Image source={defaultImage} style={doctorStyles.doctorImage} />

//             <View style={doctorStyles.infoContainer}>
//                 <Text style={doctorStyles.doctorName}>{doctor.name}</Text>
//                 <Text style={doctorStyles.doctorSpec}>{doctor.specialization || "General Practitioner"}</Text>
//                 <Text style={doctorStyles.doctorEmail}>{doctor.email}</Text>

//                 <View style={doctorStyles.expertiseContainer}>
//                     <Ionicons name="medical" size={14} color="#10B981" />
//                     <Text style={doctorStyles.expertiseText}>Available for consultations</Text>
//                 </View>
//             </View>

//             <TouchableOpacity style={[doctorStyles.bookButton, isLoading && doctorStyles.bookButtonDisabled]} onPress={onBook} disabled={isLoading}>
//                 {isLoading ? <ActivityIndicator size="small" color="white" /> : <Text style={doctorStyles.bookButtonText}>Consult Now</Text>}
//             </TouchableOpacity>
//         </View>
//     );
// };

// export default function DoctorsScreen() {
//     const [doctors, setDoctors] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [refreshing, setRefreshing] = useState(false);
//     const [creatingConsultation, setCreatingConsultation] = useState(false);
//     const [currentDoctorId, setCurrentDoctorId] = useState(null);

//     const router = useRouter();
//     const { userProfile, logout } = useUser();

//     useEffect(() => {
//         loadDoctors();
//     }, []);

//     const loadDoctors = async () => {
//         try {
//             console.log("🔄 Loading doctors...");

//             // Get all users and filter for doctors
//             const allUsers = await databases.listDocuments(DATABASE_ID, COLLECTIONS.USERS);
//             console.log("🔍 ALL users in database:", allUsers.documents);

//             // Filter users who are doctors (using userType field)
//             const doctorsData = allUsers.documents.filter((user) => user.userType === "doctor");

//             console.log("✅ Doctors found:", doctorsData);
//             setDoctors(doctorsData);
//         } catch (error) {
//             console.error("❌ Failed to load doctors:", error);

//             // Fallback: try to load all users and manually identify doctors
//             try {
//                 const allUsers = await databases.listDocuments(DATABASE_ID, COLLECTIONS.USERS);
//                 const possibleDoctors = allUsers.documents.filter((user) => {
//                     // Various ways to identify doctors
//                     return user.userType === "doctor" || user.email.includes("dr.") || user.email.includes("doctor") || user.name.includes("Dr.");
//                 });
//                 setDoctors(possibleDoctors);
//             } catch (fallbackError) {
//                 console.error("❌ Fallback also failed:", fallbackError);
//             }
//         } finally {
//             setLoading(false);
//             setRefreshing(false);
//         }
//     };

//     const onRefresh = () => {
//         setRefreshing(true);
//         loadDoctors();
//     };

//     const handleBookDoctor = async (doctor) => {
//         if (!userProfile) {
//             Alert.alert("Error", "Please log in to start a consultation");
//             return;
//         }

//         // Set the current doctor being consulted and show loading
//         setCurrentDoctorId(doctor.$id);
//         setCreatingConsultation(true);

//         try {
//             console.log("🔄 Creating consultation with doctor:", doctor.name);

//             const consultationId = ID.unique();
//             const consultationData = {
//                 patientId: userProfile.$id,
//                 doctorId: doctor.$id,
//                 patientName: userProfile.name,
//                 doctorName: doctor.name,
//                 status: "active",
//                 createdAt: new Date().toISOString(),
//                 symptoms: "Patient will describe symptoms in chat",
//             };

//             await databases.createDocument(DATABASE_ID, COLLECTIONS.CONSULTATIONS, consultationId, consultationData);

//             console.log("✅ Consultation created:", consultationId);

//             // Navigate directly to chat
//             router.push({
//                 pathname: "/(dashboard)/chat",
//                 params: {
//                     consultationId: consultationId,
//                     doctorName: doctor.name,
//                     patientName: userProfile.name,
//                 },
//             });
//         } catch (error) {
//             console.error("❌ Failed to create consultation:", error);
//             Alert.alert("Error", "Failed to start consultation: " + error.message);
//         } finally {
//             // Reset loading states
//             setCreatingConsultation(false);
//             setCurrentDoctorId(null);
//         }
//     };

//     // const handleBookDoctor = async (doctor) => {
//     //     if (!userProfile) {
//     //         Alert.alert("Error", "Please log in to start a consultation");
//     //         return;
//     //     }

//     //     setCurrentDoctorId(doctor.$id);
//     //     setCreatingConsultation(true);

//     //     try {
//     //         console.log("🔄 Checking for existing consultation...");

//     //         // FIRST: Check if there's already an active consultation with this doctor
//     //         const allConsultations = await databases.listDocuments(DATABASE_ID, COLLECTIONS.CONSULTATIONS);

//     //         const existingConsultation = allConsultations.documents.find(
//     //             (consultation) => consultation.patientId === userProfile.$id && consultation.doctorId === doctor.$id && consultation.status === "active"
//     //         );

//     //         let consultationId;

//     //         if (existingConsultation) {
//     //             // Use existing consultation
//     //             consultationId = existingConsultation.$id;
//     //             console.log("✅ Using existing consultation:", consultationId);
//     //         } else {
//     //             // Create new consultation
//     //             consultationId = ID.unique();
//     //             console.log("🔄 Creating NEW consultation:", consultationId);

//     //             const consultationData = {
//     //                 patientId: userProfile.$id,
//     //                 doctorId: doctor.$id,
//     //                 patientName: userProfile.name,
//     //                 doctorName: doctor.name,
//     //                 status: "active",
//     //                 createdAt: new Date().toISOString(),
//     //                 symptoms: "Patient will describe symptoms in chat",
//     //             };

//     //             await databases.createDocument(DATABASE_ID, COLLECTIONS.CONSULTATIONS, consultationId, consultationData);
//     //             console.log("✅ New consultation created");
//     //         }

//     //         // Navigate to chat with the consultation ID (either existing or new)
//     //         router.push({
//     //             pathname: "/(dashboard)/chat",
//     //             params: {
//     //                 consultationId: consultationId,
//     //                 doctorName: doctor.name,
//     //                 patientName: userProfile.name,
//     //             },
//     //         });
//     //     } catch (error) {
//     //         console.error("❌ Failed to handle doctor booking:", error);
//     //         Alert.alert("Error", "Failed to start consultation: " + error.message);
//     //     } finally {
//     //         setCreatingConsultation(false);
//     //         setCurrentDoctorId(null);
//     //     }
//     // };

//     // Check if a specific doctor is currently being consulted
//     const isDoctorLoading = (doctorId) => {
//         return creatingConsultation && currentDoctorId === doctorId;
//     };

//     const handleLogout = async () => {
//         try {
//             await logout();
//         } catch (error) {
//             console.error("Logout error:", error);
//         }
//     };

//     if (loading) {
//         return (
//             <SafeAreaView style={{ flex: 1, backgroundColor: "#E6FFFA" }}>
//                 <View style={doctorStyles.centered}>
//                     <ActivityIndicator size="large" color="#10B981" />
//                     <Text style={doctorStyles.loadingText}>Loading doctors...</Text>
//                 </View>
//             </SafeAreaView>
//         );
//     }

//     return (
//         <PatientOnly>
//             <GradientBackHeader/>
//             <SafeAreaView style={{ flex: 1, backgroundColor: "#E6FFFA" }}>
//                 <ScrollView
//                     contentContainerStyle={doctorStyles.scrollContainer}
//                     refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={["#10B981"]} tintColor="#10B981" />}
//                 >
//                     <Spacer />
//                     {/* Header Section */}
//                     <View style={doctorStyles.header}>
//                         <Text style={doctorStyles.title}>All Doctors</Text>
//                         <Text style={doctorStyles.subtitle}>{doctors.length} doctors available</Text>
//                     </View>

//                     {/* Doctors List */}
//                     {doctors.length > 0 ? (
//                         doctors.map((doctor, index) => <DoctorCard key={doctor.$id || index} doctor={doctor} onBook={() => handleBookDoctor(doctor)} isLoading={isDoctorLoading(doctor.$id)} />)
//                     ) : (
//                         <View style={doctorStyles.emptyState}>
//                             <Ionicons name="medical-outline" size={60} color="#FF9E67" />
//                             <Text style={doctorStyles.noDoctorsText}>No Doctors Available</Text>
//                             <Text style={doctorStyles.noDoctorsSubtext}>There are currently no doctors registered in the system.</Text>
//                             <TouchableOpacity style={doctorStyles.retryButton} onPress={loadDoctors}>
//                                 <Ionicons name="refresh" size={20} color="white" />
//                                 <Text style={doctorStyles.retryButtonText}>Try Again</Text>
//                             </TouchableOpacity>
//                         </View>
//                     )}

//                     {/* Back to Categories Button */}
//                     {doctors.length > 0 && (
//                         <TouchableOpacity style={doctorStyles.categoriesButton} onPress={() => router.push("/(dashboard)/specialists")}>
//                             <Ionicons name="grid-outline" size={20} color="#10B981" />
//                             <Text style={doctorStyles.categoriesButtonText}>Browse by Specialty</Text>
//                         </TouchableOpacity>
//                     )}

//                     {/* Logout Button */}
//                     <TouchableOpacity style={doctorStyles.logoutButton} onPress={handleLogout}>
//                         <Ionicons name="log-out-outline" size={20} color="#FF6B6B" />
//                         <Text style={doctorStyles.logoutButtonText}>Logout</Text>
//                     </TouchableOpacity>
//                 </ScrollView>
//             <ThemedTabBar/>
//             </SafeAreaView>
//         </PatientOnly>
//     );
// }

// const doctorStyles = StyleSheet.create({
//     scrollContainer: {
//         flexGrow: 1,
//         alignItems: "center",
//         backgroundColor: "white",
//         paddingBottom: 30,
//     },
//     centered: {
//         flex: 1,
//         justifyContent: "center",
//         alignItems: "center",
//     },
//     loadingText: {
//         marginTop: 10,
//         fontSize: 16,
//         color: "#10B981",
//     },
//     header: {
//         alignItems: "center",
//         paddingVertical: 20,
//         paddingHorizontal: 20,
//         width: "100%",
//     },
//     title: {
//         fontSize: 28,
//         fontWeight: "bold",
//         color: "#10B981",
//         marginBottom: 5,
//     },
//     subtitle: {
//         fontSize: 16,
//         color: "#666",
//     },
//     cardContainer: {
//         flexDirection: "row",
//         alignItems: "center",
//         backgroundColor: "#F0FDF4",
//         padding: 15,
//         borderRadius: 15,
//         marginHorizontal: 15,
//         marginVertical: 8,
//         width: "90%",
//         shadowColor: "#000",
//         shadowOffset: { width: 0, height: 2 },
//         shadowOpacity: 0.1,
//         shadowRadius: 3,
//         elevation: 3,
//     },
//     doctorImage: {
//         width: 60,
//         height: 60,
//         borderRadius: 30,
//         marginRight: 15,
//     },
//     infoContainer: {
//         flex: 1,
//     },
//     doctorName: {
//         fontSize: 16,
//         fontWeight: "bold",
//         color: "#333",
//     },
//     doctorSpec: {
//         fontSize: 14,
//         color: "#10B981",
//         fontWeight: "600",
//         marginBottom: 2,
//     },
//     doctorEmail: {
//         fontSize: 12,
//         color: "#666",
//         marginBottom: 5,
//     },
//     expertiseContainer: {
//         flexDirection: "row",
//         alignItems: "center",
//     },
//     expertiseText: {
//         fontSize: 12,
//         color: "#10B981",
//         marginLeft: 5,
//     },
//     bookButton: {
//         backgroundColor: "#FF9E67",
//         paddingHorizontal: 15,
//         paddingVertical: 12,
//         borderRadius: 15,
//         minWidth: 100,
//         alignItems: "center",
//         justifyContent: "center",
//         height: 40,
//     },
//     bookButtonDisabled: {
//         opacity: 0.6,
//     },
//     bookButtonText: {
//         color: "white",
//         fontWeight: "bold",
//         fontSize: 12,
//     },
//     emptyState: {
//         alignItems: "center",
//         padding: 40,
//         marginTop: 50,
//     },
//     noDoctorsText: {
//         fontSize: 20,
//         color: "#FF9E67",
//         marginTop: 15,
//         textAlign: "center",
//         fontWeight: "bold",
//     },
//     noDoctorsSubtext: {
//         fontSize: 14,
//         color: "#666",
//         marginTop: 8,
//         textAlign: "center",
//         lineHeight: 20,
//     },
//     retryButton: {
//         flexDirection: "row",
//         alignItems: "center",
//         backgroundColor: "#10B981",
//         paddingHorizontal: 20,
//         paddingVertical: 12,
//         borderRadius: 20,
//         marginTop: 15,
//         gap: 8,
//     },
//     retryButtonText: {
//         color: "white",
//         fontWeight: "bold",
//         fontSize: 14,
//     },
//     categoriesButton: {
//         flexDirection: "row",
//         alignItems: "center",
//         backgroundColor: "#F0FDF4",
//         paddingHorizontal: 20,
//         paddingVertical: 12,
//         borderRadius: 20,
//         marginTop: 20,
//         marginBottom: 10,
//         borderWidth: 2,
//         borderColor: "#10B981",
//         gap: 8,
//     },
//     categoriesButtonText: {
//         color: "#10B981",
//         fontWeight: "bold",
//         fontSize: 14,
//     },
//     logoutButton: {
//         flexDirection: "row",
//         alignItems: "center",
//         backgroundColor: "#FFF5F5",
//         paddingHorizontal: 20,
//         paddingVertical: 12,
//         borderRadius: 20,
//         marginTop: 10,
//         borderWidth: 2,
//         borderColor: "#FF6B6B",
//         gap: 8,
//     },
//     logoutButtonText: {
//         color: "#FF6B6B",
//         fontWeight: "bold",
//         fontSize: 14,
//     },
// });



import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, SafeAreaView, ActivityIndicator, RefreshControl, Alert } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useUser } from "../../hooks/useUser";
import { databases, DATABASE_ID, COLLECTIONS, ID, Query } from "../../lib/appwrite";
import PatientOnly from "../../components/auth/PatientOnly";
import Spacer from "../../components/Spacer";
import ThemedTabBar from '../../components/ThemedTabBar'
import ThemedHeader from '../../components/GradientBackHeader'
const DoctorCard = ({ doctor, onBook, isLoading }) => {
    const defaultImage = require("../../assets/doctor.png");

    return (
        <View style={doctorStyles.cardContainer}>
            <Image source={defaultImage} style={doctorStyles.doctorImage} />

            <View style={doctorStyles.infoContainer}>
                <Text style={doctorStyles.doctorName}>{doctor.name}</Text>
                <Text style={doctorStyles.doctorSpec}>{doctor.specialization || "General Practitioner"}</Text>
                <Text style={doctorStyles.doctorEmail}>{doctor.email}</Text>

                <View style={doctorStyles.expertiseContainer}>
                    <Ionicons name="medical" size={14} color="#10B981" />
                    <Text style={doctorStyles.expertiseText}>Available for consultations</Text>
                </View>
            </View>

            <TouchableOpacity style={[doctorStyles.bookButton, isLoading && doctorStyles.bookButtonDisabled]} onPress={onBook} disabled={isLoading}>
                {isLoading ? <ActivityIndicator size="small" color="white" /> : <Text style={doctorStyles.bookButtonText}>Consult Now</Text>}
            </TouchableOpacity>
        </View>
    );
};

export default function DoctorsScreen() {
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [creatingConsultation, setCreatingConsultation] = useState(false);
    const [currentDoctorId, setCurrentDoctorId] = useState(null);

    const router = useRouter();
    const { userProfile, logout } = useUser();

    useEffect(() => {
        loadDoctors();
    }, []);

    const loadDoctors = async () => {
        try {
            console.log("🔄 Loading doctors...");

            // Get all users and filter for doctors
            const allUsers = await databases.listDocuments(DATABASE_ID, COLLECTIONS.USERS);
            console.log("🔍 ALL users in database:", allUsers.documents);

            // Filter users who are doctors (using userType field)
            const doctorsData = allUsers.documents.filter((user) => user.userType === "doctor");

            console.log("✅ Doctors found:", doctorsData);
            setDoctors(doctorsData);
        } catch (error) {
            console.error("❌ Failed to load doctors:", error);

            // Fallback: try to load all users and manually identify doctors
            try {
                const allUsers = await databases.listDocuments(DATABASE_ID, COLLECTIONS.USERS);
                const possibleDoctors = allUsers.documents.filter((user) => {
                    // Various ways to identify doctors
                    return user.userType === "doctor" || user.email.includes("dr.") || user.email.includes("doctor") || user.name.includes("Dr.");
                });
                setDoctors(possibleDoctors);
            } catch (fallbackError) {
                console.error("❌ Fallback also failed:", fallbackError);
            }
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    const onRefresh = () => {
        setRefreshing(true);
        loadDoctors();
    };

    // const handleBookDoctor = async (doctor) => {
    //     if (!userProfile) {
    //         Alert.alert("Error", "Please log in to start a consultation");
    //         return;
    //     }

    //     // Set the current doctor being consulted and show loading
    //     setCurrentDoctorId(doctor.$id);
    //     setCreatingConsultation(true);

    //     try {
    //         console.log("🔄 Creating consultation with doctor:", doctor.name);

    //         const consultationId = ID.unique();
    //         const consultationData = {
    //             patientId: userProfile.$id,
    //             doctorId: doctor.$id,
    //             patientName: userProfile.name,
    //             doctorName: doctor.name,
    //             status: "active",
    //             createdAt: new Date().toISOString(),
    //             symptoms: "Patient will describe symptoms in chat",
    //         };

    //         await databases.createDocument(DATABASE_ID, COLLECTIONS.CONSULTATIONS, consultationId, consultationData);

    //         console.log("✅ Consultation created:", consultationId);

    //         // Navigate directly to chat
    //         router.push({
    //             pathname: "/(dashboard)/chat",
    //             params: {
    //                 consultationId: consultationId,
    //                 doctorName: doctor.name,
    //                 patientName: userProfile.name,
    //             },
    //         });
    //     } catch (error) {
    //         console.error("❌ Failed to create consultation:", error);
    //         Alert.alert("Error", "Failed to start consultation: " + error.message);
    //     } finally {
    //         // Reset loading states
    //         setCreatingConsultation(false);
    //         setCurrentDoctorId(null);
    //     }
    // };

    const handleBookDoctor = async (doctor) => {
        if (!userProfile) {
            Alert.alert("Error", "Please log in to start a consultation");
            return;
        }

        // Set the current doctor being consulted and show loading
        setCurrentDoctorId(doctor.$id);
        setCreatingConsultation(true);

        try {
            console.log("🔄 Checking for existing consultation with doctor:", doctor.name);
            console.log("👤 Current user ID:", userProfile.$id);

            // FIRST: Check if there's already an active consultation with this doctor
            const existingConsultations = await databases.listDocuments(DATABASE_ID, COLLECTIONS.CONSULTATIONS, [
                Query.equal("patientId", userProfile.$id),
                Query.equal("doctorId", doctor.$id),
                Query.equal("status", "active"),
            ]);

            console.log("📋 Existing consultations found:", existingConsultations.documents.length);

            let consultationId;
            let consultationToUse;

            if (existingConsultations.documents.length > 0) {
                // Use the existing consultation
                consultationToUse = existingConsultations.documents[0];
                consultationId = consultationToUse.$id;
                console.log("✅ Using EXISTING consultation:", consultationId);
                console.log("📝 Existing consultation details:", consultationToUse);
            } else {
                // Create new consultation
                consultationId = ID.unique();
                console.log("🔄 Creating NEW consultation:", consultationId);

                const consultationData = {
                    patientId: userProfile.$id,
                    doctorId: doctor.$id,
                    patientName: userProfile.name,
                    doctorName: doctor.name,
                    status: "active",
                    createdAt: new Date().toISOString(),
                    symptoms: "Patient will describe symptoms in chat",
                };

                consultationToUse = await databases.createDocument(DATABASE_ID, COLLECTIONS.CONSULTATIONS, consultationId, consultationData);
                console.log("✅ New consultation created");
            }

            // Check if there are messages for this consultation
            const messagesResponse = await databases.listDocuments(DATABASE_ID, COLLECTIONS.MESSAGES, [Query.equal("consultationId", consultationId)]);

            console.log("💬 Messages for this consultation:", messagesResponse.documents.length);

            // Navigate to chat with the correct consultation ID
            console.log("🚀 Navigating to chat with consultation:", consultationId);
            router.push({
                pathname: "/(dashboard)/chat",
                params: {
                    consultationId: consultationId,
                    doctorName: doctor.name,
                    patientName: userProfile.name,
                },
            });
        } catch (error) {
            console.error("❌ Failed to handle doctor booking:", error);
            Alert.alert("Error", "Failed to start consultation: " + error.message);
        } finally {
            // Reset loading states
            setCreatingConsultation(false);
            setCurrentDoctorId(null);
        }
    };

    // Check if a specific doctor is currently being consulted
    const isDoctorLoading = (doctorId) => {
        return creatingConsultation && currentDoctorId === doctorId;
    };

    const handleLogout = async () => {
        try {
            await logout();
        } catch (error) {
            console.error("Logout error:", error);
        }
    };

    if (loading) {
        return (
            <SafeAreaView style={{ flex: 1, backgroundColor: "#E6FFFA" }}>
                   
                <View style={doctorStyles.centered}>
                    <ActivityIndicator size="large" color="#10B981" />
                    <Text style={doctorStyles.loadingText}>Loading doctors...</Text>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <PatientOnly>
            <ThemedHeader/>
            <SafeAreaView style={{ flex: 1, backgroundColor: "#E6FFFA" }}>
                <ScrollView
                    contentContainerStyle={doctorStyles.scrollContainer}
                    refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={["#10B981"]} tintColor="#10B981" />}
                >
                    <Spacer />
                    {/* Header Section */}
                    <View style={doctorStyles.header}>
                        <Text style={doctorStyles.title}>All Doctors</Text>
                        <Text style={doctorStyles.subtitle}>{doctors.length} doctors available</Text>
                    </View>

                    {/* Doctors List */}
                    {doctors.length > 0 ? (
                        doctors.map((doctor, index) => <DoctorCard key={doctor.$id || index} doctor={doctor} onBook={() => handleBookDoctor(doctor)} isLoading={isDoctorLoading(doctor.$id)} />)
                    ) : (
                        <View style={doctorStyles.emptyState}>
                            <Ionicons name="medical-outline" size={60} color="#FF9E67" />
                            <Text style={doctorStyles.noDoctorsText}>No Doctors Available</Text>
                            <Text style={doctorStyles.noDoctorsSubtext}>There are currently no doctors registered in the system.</Text>
                            <TouchableOpacity style={doctorStyles.retryButton} onPress={loadDoctors}>
                                <Ionicons name="refresh" size={20} color="white" />
                                <Text style={doctorStyles.retryButtonText}>Try Again</Text>
                            </TouchableOpacity>
                        </View>
                    )}

                    {/* Back to Categories Button */}
                    {doctors.length > 0 && (
                        <TouchableOpacity style={doctorStyles.categoriesButton} onPress={() => router.push("/(dashboard)/specialists")}>
                            <Ionicons name="grid-outline" size={20} color="#10B981" />
                            <Text style={doctorStyles.categoriesButtonText}>Browse by Specialty</Text>
                        </TouchableOpacity>
                    )}

                    {/* Logout Button */}
                    <TouchableOpacity style={doctorStyles.logoutButton} onPress={handleLogout}>
                        <Ionicons name="log-out-outline" size={20} color="#FF6B6B" />
                        <Text style={doctorStyles.logoutButtonText}>Logout</Text>
                    </TouchableOpacity>
                </ScrollView>
            </SafeAreaView>
                <ThemedTabBar/>
        </PatientOnly>
    );
}

const doctorStyles = StyleSheet.create({
    scrollContainer: {
        flexGrow: 1,
        alignItems: "center",
        backgroundColor: "white",
        paddingBottom: 30,
    },
    centered: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    loadingText: {
        marginTop: 10,
        fontSize: 16,
        color: "#10B981",
    },
    header: {
        alignItems: "center",
        paddingVertical: 20,
        paddingHorizontal: 20,
        width: "100%",
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#10B981",
        marginBottom: 5,
    },
    subtitle: {
        fontSize: 16,
        color: "#666",
    },
    cardContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#F0FDF4",
        padding: 15,
        borderRadius: 15,
        marginHorizontal: 15,
        marginVertical: 8,
        width: "90%",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
    },
    doctorImage: {
        width: 60,
        height: 60,
        borderRadius: 30,
        marginRight: 15,
    },
    infoContainer: {
        flex: 1,
    },
    doctorName: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#333",
    },
    doctorSpec: {
        fontSize: 14,
        color: "#10B981",
        fontWeight: "600",
        marginBottom: 2,
    },
    doctorEmail: {
        fontSize: 12,
        color: "#666",
        marginBottom: 5,
    },
    expertiseContainer: {
        flexDirection: "row",
        alignItems: "center",
    },
    expertiseText: {
        fontSize: 12,
        color: "#10B981",
        marginLeft: 5,
    },
    bookButton: {
        backgroundColor: "#FF9E67",
        paddingHorizontal: 15,
        paddingVertical: 12,
        borderRadius: 15,
        minWidth: 100,
        alignItems: "center",
        justifyContent: "center",
        height: 40,
    },
    bookButtonDisabled: {
        opacity: 0.6,
    },
    bookButtonText: {
        color: "white",
        fontWeight: "bold",
        fontSize: 12,
    },
    emptyState: {
        alignItems: "center",
        padding: 40,
        marginTop: 50,
    },
    noDoctorsText: {
        fontSize: 20,
        color: "#FF9E67",
        marginTop: 15,
        textAlign: "center",
        fontWeight: "bold",
    },
    noDoctorsSubtext: {
        fontSize: 14,
        color: "#666",
        marginTop: 8,
        textAlign: "center",
        lineHeight: 20,
    },
    retryButton: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#10B981",
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 20,
        marginTop: 15,
        gap: 8,
    },
    retryButtonText: {
        color: "white",
        fontWeight: "bold",
        fontSize: 14,
    },
    categoriesButton: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#F0FDF4",
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 20,
        marginTop: 20,
        marginBottom: 10,
        borderWidth: 2,
        borderColor: "#10B981",
        gap: 8,
    },
    categoriesButtonText: {
        color: "#10B981",
        fontWeight: "bold",
        fontSize: 14,
    },
    logoutButton: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FFF5F5",
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 20,
        marginTop: 10,
        borderWidth: 2,
        borderColor: "#FF6B6B",
        gap: 8,
    },
    logoutButtonText: {
        color: "#FF6B6B",
        fontWeight: "bold",
        fontSize: 14,
    },
});
