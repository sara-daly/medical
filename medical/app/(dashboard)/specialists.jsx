import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, SafeAreaView, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { useUser } from "../../hooks/useUser";
import { databases, DATABASE_ID, COLLECTIONS } from "../../lib/appwrite";
import PatientOnly from "../../components/auth/PatientOnly";
import Spacer from "../../components/Spacer";
import GradientBackHeader from "../../components/GradientBackHeader"; 
import ThemedTabBar from "../../components/ThemedTabBar";
const specialties = [
    { id: "cardiology", name: "CARDIOLOGY", iconUrl: require("../../assets/heart.png") },
    { id: "pediatrics", name: "PEDIATRICS", iconUrl: require("../../assets/1.png") },
    { id: "emergency", name: "EMERGENCY MEDICINE", iconUrl: require("../../assets/2.png") },
    { id: "psychiatry", name: "PSYCHIATRY", iconUrl: require("../../assets/3.png") },
    { id: "ophtamology", name: "OPHTAMOMOLOGY", iconUrl: require("../../assets/4.png") },
    { id: "dermatology", name: "DERMATOLOGY", iconUrl: require("../../assets/5.png") },
];

const SpecialtyCard = ({ specialty, onPress }) => (
    <TouchableOpacity style={specialistStyles.card} onPress={onPress}>
        <View style={specialistStyles.iconCircle}>
            <Image source={specialty.iconUrl} style={specialistStyles.iconImage} resizeMode="contain" />
        </View>
        <Text style={specialistStyles.cardText}>{specialty.name}</Text>
    </TouchableOpacity>
);

export default function SpecialistsScreen() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const { userProfile } = useUser();

    const handleSpecialtyPress = (specialtyId) => {
        router.push(`/(dashboard)/doctors/${specialtyId}`);
    };

    return (
        <PatientOnly>
             <GradientBackHeader/>
            <SafeAreaView style={{ flex: 1, backgroundColor: "#E6FFFA" }}>
                <ScrollView contentContainerStyle={specialistStyles.scrollContainer}>
                    <Spacer />
                    <Text style={specialistStyles.title}>Specialists</Text>

                    <View style={specialistStyles.gridContainer}>
                        {specialties.map((specialty) => (
                            <SpecialtyCard key={specialty.id} specialty={specialty} onPress={() => handleSpecialtyPress(specialty.id)} />
                        ))}
                    </View>

                    {/* Alternative: Direct doctors list button */}
                    <TouchableOpacity style={specialistStyles.allDoctorsButton} onPress={() => router.push("/(dashboard)/doctors")}>
                        <Text style={specialistStyles.allDoctorsText}>View All Doctors</Text>
                    </TouchableOpacity>
                </ScrollView>
            </SafeAreaView>
           
        </PatientOnly>
    );
}

const specialistStyles = StyleSheet.create({
    scrollContainer: {
        flexGrow: 1,
        alignItems: "center",
        backgroundColor: "white",
        paddingBottom: 30,
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#FF9E67",
        marginTop: 20,
        marginBottom: 30,
    },
    gridContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-around",
        paddingHorizontal: 10,
        paddingBottom: 20,
        width: "100%",
    },
    card: {
        width: "45%",
        alignItems: "center",
        marginVertical: 15,
    },
    iconCircle: {
        width: 120,
        height: 120,
        borderRadius: 60,
        borderWidth: 3,
        borderColor: "#10B981",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#F0FDF4",
    },
    iconImage: {
        width: 90,
        height: 90,
    },
    cardText: {
        marginTop: 10,
        fontSize: 14,
        fontWeight: "bold",
        color: "#333",
        textAlign: "center",
    },
    allDoctorsButton: {
        backgroundColor: "#10B981",
        paddingVertical: 12,
        paddingHorizontal: 30,
        borderRadius: 25,
        marginTop: 20,
    },
    allDoctorsText: {
        color: "white",
        fontSize: 16,
        fontWeight: "bold",
    },
});
