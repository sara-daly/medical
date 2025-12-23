// app/(dashboard)/symptoms.jsx
import { StyleSheet, TextInput, ScrollView, Alert } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { useUser } from "../../hooks/useUser";
import { databases, ID, DATABASE_ID, COLLECTIONS } from "../../lib/appwrite";

import ThemedText from "../../components/ThemedText";
import ThemedView from "../../components/ThemedView";
import Spacer from "../../components/Spacer";
import ThemedButton from "../../components/ThemedButton";
import PatientOnly from "../../components/auth/PatientOnly";

const Symptoms = () => {
    const [symptoms, setSymptoms] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const router = useRouter();
    const { doctorId, doctorName } = useLocalSearchParams();
    const { userProfile } = useUser();

    const startConsultation = async () => {
        if (!symptoms.trim()) {
            alert("Please describe your symptoms");
            return;
        }

        setSubmitting(true);
        try {
            const consultationId = ID.unique();
            console.log("🔄 Creating consultation with ID:", consultationId);
            console.log("🔍 Doctor ID:", doctorId);
            console.log("🔍 Patient ID:", userProfile.$id);

            // Prepare consultation data
            const consultationData = {
                patientId: userProfile.$id,
                doctorId: doctorId,
                symptoms: symptoms.trim(),
                patientName: userProfile.name,
                doctorName: doctorName,
                status: "pending",
            };

            console.log("📦 Consultation data:", consultationData);

            // Create consultation
            const consultation = await databases.createDocument(DATABASE_ID, COLLECTIONS.CONSULTATIONS, consultationId, consultationData);
            console.log("✅ Consultation created:", consultation.$id);

            // Create initial message with symptoms
            const messageId = ID.unique();
            const messageData = {
                consultationId: consultationId,
                senderId: userProfile.$id,
                senderType: "patient",
                senderName: userProfile.name,
                message: `Patient Symptoms: ${symptoms.trim()}`,
            };

            console.log("📦 Creating initial message:", messageData);

            const message = await databases.createDocument(DATABASE_ID, COLLECTIONS.MESSAGES, messageId, messageData);
            console.log("✅ Initial message created:", message.$id);

            // Navigate to chat
            console.log("🚀 Navigating to chat with consultationId:", consultationId);
            router.push({
                pathname: "/(dashboard)/chat",
                params: {
                    consultationId: consultationId,
                    doctorName: doctorName,
                },
            });
        } catch (error) {
            console.error("❌ Failed to create consultation:", error);
            console.error("Error details:", error.message, error.code);
            Alert.alert("Error", `Failed to start consultation: ${error.message}`);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <PatientOnly>
            <ThemedView style={styles.container} safe={true}>
                <ScrollView contentContainerStyle={styles.scrollContent}>
                    <Spacer />
                    <ThemedText title={true} style={styles.heading}>
                        Consultation with Dr. {doctorName}
                    </ThemedText>

                    <ThemedText style={styles.label}>Please describe your symptoms in detail:</ThemedText>

                    <TextInput
                        style={styles.symptomsInput}
                        value={symptoms}
                        onChangeText={setSymptoms}
                        placeholder="Describe what you're feeling, when it started, severity, etc."
                        multiline
                        numberOfLines={8}
                        textAlignVertical="top"
                    />

                    <ThemedButton onPress={startConsultation} disabled={submitting} style={styles.submitButton}>
                        <ThemedText>{submitting ? "Starting Consultation..." : "Start Consultation"}</ThemedText>
                    </ThemedButton>
                </ScrollView>
            </ThemedView>
        </PatientOnly>
    );
};

export default Symptoms;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        padding: 16,
    },
    heading: {
        fontWeight: "bold",
        textAlign: "center",
        fontSize: 18,
        marginBottom: 20,
    },
    label: {
        marginBottom: 12,
        fontSize: 16,
    },
    symptomsInput: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        padding: 16,
        fontSize: 16,
        minHeight: 200,
        marginBottom: 20,
        textAlignVertical: "top",
    },
    submitButton: {
        marginBottom: 20,
    },
});
