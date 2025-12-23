import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, SafeAreaView, ActivityIndicator, Alert } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useUser } from "../../../hooks/useUser";
import { databases, DATABASE_ID, COLLECTIONS, ID } from "../../../lib/appwrite";
import PatientOnly from "../../../components/auth/PatientOnly";
import GradientBackHeader from '../../../components/GradientBackHeader'
import ThemedTabBar from '../../../components/ThemedTabBar'
// Specialty mapping
const specialtyMapping = {
    cardiology: "Cardiologist",
    pediatrics: "Pediatrician",
    emergency: "Emergency Medicine",
    psychiatry: "Psychiatrist",
    ophtamology: "Ophthalmologist",
    dermatology: "Dermatologist",
};

const DoctorCard = ({ doctor, onBook, isLoading }) => {
    const defaultImage = require("../../../assets/OIP (19).webp");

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

export default function SpecialtyDoctorsScreen() {
    const { specialtyId } = useLocalSearchParams();
    const router = useRouter();
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [creatingConsultation, setCreatingConsultation] = useState(false);
    const [currentDoctorId, setCurrentDoctorId] = useState(null); // Track which doctor is being consulted
    const { userProfile } = useUser();

    useEffect(() => {
        loadDoctorsBySpecialty();
    }, [specialtyId]);

    const loadDoctorsBySpecialty = async () => {
        try {
            setLoading(true);
            console.log("🔄 Loading doctors for specialty:", specialtyId);

            // Get all users and filter for doctors
            const allUsers = await databases.listDocuments(DATABASE_ID, COLLECTIONS.USERS);

            // First, get ALL doctors
            const allDoctors = allUsers.documents.filter((user) => user.userType === "doctor");
            console.log("🔍 Total doctors found:", allDoctors.length);

            // Log all doctors for debugging
            allDoctors.forEach((doctor) => {
                console.log(`👨‍⚕️ ${doctor.name}: "${doctor.specialization}"`);
            });

            const targetSpecialty = specialtyMapping[specialtyId] || specialtyId;
            console.log("🎯 Target specialty:", targetSpecialty);

            // Multiple matching strategies
            const specialtyDoctors = allDoctors.filter((doctor) => {
                if (!doctor.specialization) return false;

                const userSpecialty = doctor.specialization.toLowerCase().trim();
                const targetSpecialtyLower = targetSpecialty.toLowerCase().trim();

                // Strategy 1: Exact match
                if (userSpecialty === targetSpecialtyLower) {
                    console.log(`✅ Exact match: ${doctor.name} - "${doctor.specialization}"`);
                    return true;
                }

                // Strategy 2: Contains match (user specialization contains target)
                if (userSpecialty.includes(targetSpecialtyLower)) {
                    console.log(`✅ Contains match: ${doctor.name} - "${doctor.specialization}" contains "${targetSpecialty}"`);
                    return true;
                }

                // Strategy 3: Target contains user specialization
                if (targetSpecialtyLower.includes(userSpecialty)) {
                    console.log(`✅ Reverse contains: "${targetSpecialty}" contains "${doctor.specialization}"`);
                    return true;
                }

                // Strategy 4: Keyword matching for common variations
                const specialtyKeywords = {
                    dermatology: ["dermatology", "dermatologist", "skin", "dermatologic"],
                    cardiology: ["cardiology", "cardiologist", "heart", "cardiac"],
                    pediatrics: ["pediatrics", "pediatrician", "child", "children"],
                    psychiatry: ["psychiatry", "psychiatrist", "mental", "psychology"],
                    ophtamology: ["ophtamology", "ophtamologist", "eye", "vision"],
                    emergency: ["emergency"],
                };

                const keywords = specialtyKeywords[specialtyId] || [targetSpecialtyLower];
                const hasKeyword = keywords.some((keyword) => userSpecialty.includes(keyword));

                if (hasKeyword) {
                    console.log(`✅ Keyword match: ${doctor.name} - "${doctor.specialization}" matches keywords: ${keywords}`);
                    return true;
                }

                console.log(`❌ No match: ${doctor.name} - "${doctor.specialization}" vs "${targetSpecialty}"`);
                return false;
            });

            console.log(
                "✅ Final doctors found for",
                specialtyId,
                ":",
                specialtyDoctors.map((d) => d.name)
            );
            setDoctors(specialtyDoctors);
        } catch (error) {
            console.error("❌ Failed to load doctors:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleBookDoctor = async (doctor) => {
        if (!userProfile) {
            Alert.alert("Error", "Please log in to start a consultation");
            return;
        }

        // Set the current doctor being consulted and show loading
        setCurrentDoctorId(doctor.$id);
        setCreatingConsultation(true);

        try {
            console.log("🔄 Creating consultation with doctor:", doctor.name);

            // Create a new consultation
            const consultationId = ID.unique();
            const consultationData = {
                patientId: userProfile.$id,
                doctorId: doctor.$id,
                patientName: userProfile.name,
                doctorName: doctor.name,
                status: "active",
                createdAt: new Date().toISOString(),
            };

            console.log("📦 Consultation data:", consultationData);

            // Create the consultation document
            await databases.createDocument(DATABASE_ID, COLLECTIONS.CONSULTATIONS, consultationId, consultationData);

            console.log("✅ Consultation created:", consultationId);

            // Navigate directly to chat screen with the new consultation
            router.push({
                pathname: "/(dashboard)/chat",
                params: {
                    consultationId: consultationId,
                    doctorName: doctor.name,
                    patientName: userProfile.name,
                },
            });
        } catch (error) {
            console.error("❌ Failed to create consultation:", error);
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

    const specialtyName = specialtyId ? specialtyId.toUpperCase() : "SPECIALTY";

    if (loading) {
        return (
            <SafeAreaView style={{ flex: 1, backgroundColor: "#E6FFFA" }}>
                <View style={doctorStyles.centered}>
                    <ActivityIndicator size="large" color="#10B981" />
                    <Text style={doctorStyles.loadingText}>Loading {specialtyName} doctors...</Text>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <PatientOnly>
                <GradientBackHeader/>
            <SafeAreaView style={{ flex: 1, backgroundColor: "#E6FFFA" }}>
                <ScrollView contentContainerStyle={doctorStyles.scrollContainer}>
                    <Text style={doctorStyles.title}>{specialtyName} Specialists</Text>
                    <Text style={doctorStyles.subtitle}>{doctors.length} doctors available</Text>

                    {doctors.length > 0 ? (
                        doctors.map((doctor, index) => <DoctorCard key={doctor.$id || index} doctor={doctor} onBook={() => handleBookDoctor(doctor)} isLoading={isDoctorLoading(doctor.$id)} />)
                    ) : (
                        <View style={doctorStyles.emptyState}>
                            <Ionicons name="medical-outline" size={50} color="#FF9E67" />
                            <Text style={doctorStyles.noDoctorsText}>No doctors found for {specialtyName}</Text>
                            <Text style={doctorStyles.noDoctorsSubtext}>Try viewing all doctors or check back later.</Text>
                            <TouchableOpacity style={doctorStyles.browseButton} onPress={() => router.push("/(dashboard)/doctors")}>
                                <Text style={doctorStyles.browseButtonText}>Browse All Doctors</Text>
                            </TouchableOpacity>
                        </View>
                    )}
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
        paddingBottom: 20,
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
    title: {
        fontSize: 22,
        fontWeight: "bold",
        color: "#10B981",
        marginTop: 20,
        marginBottom: 5,
    },
    subtitle: {
        fontSize: 14,
        color: "#666",
        marginBottom: 20,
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
    },
    noDoctorsText: {
        fontSize: 18,
        color: "#FF9E67",
        marginTop: 10,
        textAlign: "center",
    },
    noDoctorsSubtext: {
        fontSize: 14,
        color: "#666",
        marginTop: 5,
        textAlign: "center",
    },
    browseButton: {
        backgroundColor: "#10B981",
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 20,
        marginTop: 15,
    },
    browseButtonText: {
        color: "white",
        fontWeight: "bold",
    },
});
