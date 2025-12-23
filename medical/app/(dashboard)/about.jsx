// app/about.jsx
import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { CustomHeader, CustomFooter } from './_layout';
import { useRouter } from 'expo-router';
import GradientBackHeader from "../../components/GradientBackHeader";

export default function AboutScreen() {
    const router = useRouter();

    const teamMembers = [
        { name: 'Dr. Ahmed Eskandar', role: 'Cardiologist and Consultant' },
        { name: 'Dr. Lobna Kheder', role: 'Surgeon' },
        { name: 'Dr. Ahd Shammas', role: 'Pediatrician' },
        { name: 'Dr.Sara AL-dalle', role: 'Gynecologist' },
        { name: 'Dr. Salma Hedar', role: 'Internal Medicine Specialist' }
    ];

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#E6FFFA' }}>
      < GradientBackHeader/>
            <ScrollView contentContainerStyle={aboutStyles.container}>
                <View style={aboutStyles.content}>
                    <Text style={aboutStyles.title}>About Our App</Text>
                    
                    <View style={aboutStyles.section}>
                        <Text style={aboutStyles.sectionTitle}>Our Mission</Text>
                        <Text style={aboutStyles.sectionText}>
                            We aim to provide exceptional and easily accessible medical care for everyone through our digital platform that connects patients with the best specialized doctors.
                        </Text>
                    </View>

                    <View style={aboutStyles.section}>
                        <Text style={aboutStyles.sectionTitle}>Our Medical Team</Text>
                        {teamMembers.map((member, index) => (
                            <View key={index} style={aboutStyles.memberCard}>
                                <Text style={aboutStyles.memberName}>{member.name}</Text>
                                <Text style={aboutStyles.memberRole}>{member.role}</Text>
                            </View>
                        ))}
                    </View>

                    <View style={aboutStyles.section}>
                        <Text style={aboutStyles.sectionTitle}>Our Features</Text>
                        <View style={aboutStyles.featureItem}>
                            <Text style={aboutStyles.featureText}>• Easy appointment booking</Text>
                        </View>
                        <View style={aboutStyles.featureItem}>
                            <Text style={aboutStyles.featureText}>• Remote medical consultations</Text>
                        </View>
                        <View style={aboutStyles.featureItem}>
                            <Text style={aboutStyles.featureText}>• Health condition monitoring</Text>
                        </View>
                        <View style={aboutStyles.featureItem}>
                            <Text style={aboutStyles.featureText}>• Electronic medical records</Text>
                        </View>
                        <View style={aboutStyles.featureItem}>
                            <Text style={aboutStyles.featureText}>• Multi-language support</Text>
                        </View>
                    </View>

                    <View style={aboutStyles.section}>
                        <Text style={aboutStyles.sectionTitle}>Contact Us</Text>
                        <Text style={aboutStyles.contactText}>
                            📞 Phone: +963 123 456 789{'\n'}
                            📧 Email: info@medpro.com{'\n'}
                            📍 Address: tartous, Syria
                        </Text>
                    </View>
                </View>
            </ScrollView>
            {/* <CustomFooter /> */}
        </SafeAreaView>
    );
}

const aboutStyles = StyleSheet.create({
    container: {
        flexGrow: 1,
        backgroundColor: '#E6FFFA',
    },
    content: {
        padding: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#10B981',
        textAlign: 'center',
        marginBottom: 30,
        marginTop: 10,
    },
    section: {
        backgroundColor: 'white',
        borderRadius: 15,
        padding: 20,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#059669',
        marginBottom: 15,
        textAlign: 'left',
    },
    sectionText: {
        fontSize: 16,
        color: '#333',
        lineHeight: 24,
        textAlign: 'left',
    },
    memberCard: {
        backgroundColor: '#F0FDF4',
        padding: 15,
        borderRadius: 10,
        marginBottom: 10,
        borderLeftWidth: 4,
        borderLeftColor: '#10B981',
    },
    memberName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#065F46',
        textAlign: 'left',
    },
    memberRole: {
        fontSize: 14,
        color: '#6B7280',
        textAlign: 'left',
        marginTop: 5,
    },
    featureItem: {
        marginBottom: 10,
    },
    featureText: {
        fontSize: 16,
        color: '#333',
        textAlign: 'left',
    },
    contactText: {
        fontSize: 16,
        color: '#333',
        lineHeight: 24,
        textAlign: 'left',
    },
});