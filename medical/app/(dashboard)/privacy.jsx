// app/privacy.jsx
import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, Image, Linking, TouchableOpacity } from 'react-native';
import { CustomHeader, CustomFooter } from './_layout';
import { Ionicons } from '@expo/vector-icons';
import GradientBackHeader from "../../components/GradientBackHeader";

import ahmadImage from '../../assets/1.png';
import ahmad from '../../assets/images/ahmad.jpg';
import ahd from '../../assets/images/ahd1.png';
import lobna from '../../assets/images/lobna.png';
import sara from '../../assets/images/sara.png';
import salma from '../../assets/images/salma.jpg';
import testImage from '../../assets/2.png';


export default function PrivacyScreen() {
    const teamMembers = [
        {
            name: 'Ahmed Eskandar',
            role: 'Team Leader & Front End Developer',
            image: ahmad, 
            linkedin: '',
            facebook: ''
        },
        {
            name: 'Lobna Kheder',
            role: 'UI/UX Designer',
            image: lobna,
            linkedin: '',
            facebook: ''
        },
        {
            name: 'Salma Hedar',
            role: 'UI/UX Designer',
            image: salma,
            linkedin: '',
            facebook: ''
        },
        {
            name: 'Sara Al-dalle',
            role: 'Front End Developer',
            image: sara,
            linkedin: '',
            facebook: ''
        },
        {
            name: 'Ahd Shammas',
            role: 'Full Stack Manager',
            image: ahd,
            linkedin: '',
            facebook: ''
        }
    ];

    const openLink = (url) => {
        Linking.openURL(url).catch(err => console.error('Failed to open URL:', err));
    };

    const renderImage = (imageSource) => {
        if (typeof imageSource === 'number') {
        
            return <Image source={imageSource} style={privacyStyles.memberImage} />;
        } else if (imageSource && imageSource.uri) {
          
            return <Image source={imageSource} style={privacyStyles.memberImage} />;
        } else {
    
            return (
                <View style={[privacyStyles.memberImage, privacyStyles.defaultImage]}>
                    <Ionicons name="person" size={30} color="#999" />
                </View>
            );
        }
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#E6FFFA' }}>
            <GradientBackHeader/>
            <ScrollView contentContainerStyle={privacyStyles.container}>
                <View style={privacyStyles.content}>
                    <Text style={privacyStyles.title}>Designed by Great B4F Tartous Team</Text>
                    
                    <View style={privacyStyles.section}>
                        <Text style={privacyStyles.sectionTitle}>Our Amazing Team</Text>
                        <Text style={privacyStyles.sectionText}>
                            Meet the talented individuals who worked tirelessly to bring this application to life. 
                            Our diverse team of professionals collaborated to create the best medical platform for you.
                        </Text>
                    </View>

                    <View style={privacyStyles.teamContainer}>
                        {teamMembers.map((member, index) => (
                            <View key={index} style={privacyStyles.memberCard}>
                                {renderImage(member.image)}
                                <View style={privacyStyles.memberInfo}>
                                    <Text style={privacyStyles.memberName}>{member.name}</Text>
                                    <Text style={privacyStyles.memberRole}>{member.role}</Text>
                                    <View style={privacyStyles.socialLinks}>
                                        <TouchableOpacity 
                                            style={privacyStyles.socialButton}
                                            onPress={() => openLink(member.linkedin)}
                                        >
                                            <Ionicons name="logo-linkedin" size={20} color="#0077B5" />
                                        </TouchableOpacity>
                                        <TouchableOpacity 
                                            style={privacyStyles.socialButton}
                                            onPress={() => openLink(member.facebook)}
                                        >
                                            <Ionicons name="logo-facebook" size={20} color="#4267B2" />
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            </View>
                        ))}
                    </View>

                    <View style={privacyStyles.section}>
                        <Text style={privacyStyles.sectionTitle}>About Great B4F Tartous Team</Text>
                        <Text style={privacyStyles.sectionText}>
                            Great B4F Tartous Team is a group of passionate developers and designers dedicated to creating 
                            innovative solutions that make a positive impact on healthcare and technology in Syria 
                            and beyond.
                        </Text>
                    </View>

                    <View style={privacyStyles.contactSection}>
                        <Text style={privacyStyles.contactTitle}>Connect With Us</Text>
                        <View style={privacyStyles.contactButtons}>
                            <TouchableOpacity 
                                style={privacyStyles.contactButton}
                                onPress={() => openLink('https://facebook.com/b4ftartous')}
                            >
                                <Ionicons name="logo-facebook" size={24} color="#4267B2" />
                                <Text style={privacyStyles.contactButtonText}>Facebook Page</Text>
                            </TouchableOpacity>
                            <TouchableOpacity 
                                style={privacyStyles.contactButton}
                                onPress={() => openLink('https://linkedin.com/company/b4ftartous')}
                            >
                                <Ionicons name="logo-linkedin" size={24} color="#0077B5" />
                                <Text style={privacyStyles.contactButtonText}>LinkedIn</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View style={privacyStyles.infoSection}>
                        <Text style={privacyStyles.infoText}>
                            📧 Email: contact@b4ftartous.com{'\n'}
                            🌐 Website: www.b4ftartous.com{'\n'}
                            📱 Phone: +963 123 456 789
                        </Text>
                    </View>
                </View>
            </ScrollView>
            {/* <CustomFooter /> */}
        </SafeAreaView>
    );
}

const privacyStyles = StyleSheet.create({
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
    teamContainer: {
        marginBottom: 20,
    },
    memberCard: {
        backgroundColor: 'white',
        borderRadius: 15,
        padding: 15,
        marginBottom: 15,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
    },
    memberImage: {
        width: 70,
        height: 70,
        borderRadius: 35,
        marginRight: 15,
    },
    defaultImage: {
        backgroundColor: '#F3F4F6',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#E5E7EB',
    },
    memberInfo: {
        flex: 1,
    },
    memberName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#065F46',
        marginBottom: 5,
    },
    memberRole: {
        fontSize: 14,
        color: '#6B7280',
        marginBottom: 10,
    },
    socialLinks: {
        flexDirection: 'row',
    },
    socialButton: {
        padding: 8,
        marginRight: 10,
        backgroundColor: '#F3F4F6',
        borderRadius: 8,
    },
    contactSection: {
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
    contactTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#059669',
        marginBottom: 15,
        textAlign: 'center',
    },
    contactButtons: {
        flexDirection: 'row',
        justifyContent: 'space-around',
    },
    contactButton: {
        alignItems: 'center',
        padding: 15,
        backgroundColor: '#F0FDF4',
        borderRadius: 10,
        minWidth: 120,
    },
    contactButtonText: {
        marginTop: 8,
        fontSize: 12,
        color: '#065F46',
        fontWeight: '600',
    },
    infoSection: {
        backgroundColor: '#F0FDF4',
        borderRadius: 15,
        padding: 20,
        marginBottom: 20,
        borderLeftWidth: 4,
        borderLeftColor: '#10B981',
    },
    infoText: {
        fontSize: 16,
        color: '#065F46',
        lineHeight: 24,
        textAlign: 'left',
    },
});