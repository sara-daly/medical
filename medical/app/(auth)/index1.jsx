
import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, SafeAreaView } from 'react-native';
import { CustomHeader, CustomTabBar } from './_layout'; 
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import doctor from '../../assets/doctor.png'
import { LinearGradient } from 'expo-linear-gradient';
// import ThemedHeader from "../../components/ThemedTabBar"; 
export default function HomeScreen() {
    const router = useRouter();

    const services = [
        {
            icon: 'videocam-outline',
            title: 'Video Consultations',
            description: 'Connect with doctors via secure video calls'
        },
        {
            icon: 'calendar-outline',
            title: 'Appointment Booking',
            description: 'Book appointments with specialists easily'
        },
        {
            icon: 'medical-outline',
            title: 'Medical Records',
            description: 'Access your health records anytime'
        },
        {
            icon: 'chatbubble-outline',
            title: '24/7 Support',
            description: 'Get medical advice round the clock'
        }
    ];

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#E6FFFA' }}>
            {/* <ThemedHeader/> */}
            <ScrollView contentContainerStyle={homeStyles.scrollContainer}>
                
                {/* Hero Section */}
                <LinearGradient
                    colors={['#9afef2dd', '#f8bb85da']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={homeStyles.heroSection}
                >
                    <View style={homeStyles.heroContent}>
                        <View style={homeStyles.heroText}>
                            <Text style={homeStyles.welcomeText}>Welcome to HOUSECARE!</Text>
                            <Text style={homeStyles.tagline}>
                                Let's take care of your health{'\n'}anytime, anywhere
                            </Text>
                            <TouchableOpacity 
                                style={homeStyles.ctaButton}
                                onPress={() => router.push('/login')}
                            >
                                <Text style={homeStyles.ctaButtonText}>Get Started</Text>
                                <Ionicons name="arrow-forward" size={20} color="white" />
                            </TouchableOpacity>
                        </View>
                        <Image
                            source={doctor}
                            style={homeStyles.doctorsImage}
                            resizeMode="contain"
                        />
                    </View>
                </LinearGradient>

                {/* Services Section */}
                <View style={homeStyles.servicesSection}>
                    <Text style={homeStyles.sectionTitle}>Our Services</Text>
                    <Text style={homeStyles.sectionSubtitle}>
                        Comprehensive healthcare solutions at your fingertips
                    </Text>
                    
                    <View style={homeStyles.servicesGrid}>
                        {services.map((service, index) => (
                            <View key={index} style={homeStyles.serviceCard}>
                                <View style={homeStyles.serviceIcon}>
                                    <Ionicons name={service.icon} size={32} color="#FF9E67" />
                                </View>
                                <Text style={homeStyles.serviceTitle}>{service.title}</Text>
                                <Text style={homeStyles.serviceDescription}>{service.description}</Text>
                            </View>
                        ))}
                    </View>
                </View>

                {/* About Section */}
                <LinearGradient
                    colors={['#f8bb85da', '#9afef2dd']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={homeStyles.aboutSection}
                >
                    <View style={homeStyles.aboutContent}>
                        <Text style={homeStyles.aboutTitle}>About HOUSECARE</Text>
                        <Text style={homeStyles.aboutText}>
                            At HOUSECARE, we bring the doctor to you - anytime, anywhere. 
                            Join thousands of users who trust us for quick, private, and 
                            reliable medical care from the comfort of your home.
                        </Text>
                        
                        <View style={homeStyles.statsContainer}>
                            <View style={homeStyles.statItem}>
                                <Text style={homeStyles.statNumber}>10K+</Text>
                                <Text style={homeStyles.statLabel}>Happy Patients</Text>
                            </View>
                            <View style={homeStyles.statItem}>
                                <Text style={homeStyles.statNumber}>200+</Text>
                                <Text style={homeStyles.statLabel}>Expert Doctors</Text>
                            </View>
                            <View style={homeStyles.statItem}>
                                <Text style={homeStyles.statNumber}>24/7</Text>
                                <Text style={homeStyles.statLabel}>Support</Text>
                            </View>
                        </View>

                        <TouchableOpacity 
                            style={homeStyles.aboutButton}
                            onPress={() => router.push('(dashboard)/about')}
                        >
                            <Text style={homeStyles.aboutButtonText}>Learn More About Us</Text>
                            <Ionicons name="information-circle-outline" size={20} color="#FF9E67" />
                        </TouchableOpacity>
                    </View>
                </LinearGradient>

                {/* Features Section */}
                <View style={homeStyles.featuresSection}>
                    <Text style={homeStyles.sectionTitle}>Why Choose HOUSECARE?</Text>
                    
                    <View style={homeStyles.featuresList}>
                        <View style={homeStyles.featureItem}>
                            <Ionicons name="shield-checkmark" size={24} color="#10B981" />
                            <View style={homeStyles.featureText}>
                                <Text style={homeStyles.featureTitle}>Secure & Private</Text>
                                <Text style={homeStyles.featureDescription}>
                                    Your medical data is protected with advanced encryption
                                </Text>
                            </View>
                        </View>
                        
                        <View style={homeStyles.featureItem}>
                            <Ionicons name="time" size={24} color="#10B981" />
                            <View style={homeStyles.featureText}>
                                <Text style={homeStyles.featureTitle}>Save Time</Text>
                                <Text style={homeStyles.featureDescription}>
                                    No more waiting rooms - get care when you need it
                                </Text>
                            </View>
                        </View>
                        
                        <View style={homeStyles.featureItem}>
                            <Ionicons name="star" size={24} color="#10B981" />
                            <View style={homeStyles.featureText}>
                                <Text style={homeStyles.featureTitle}>Quality Care</Text>
                                <Text style={homeStyles.featureDescription}>
                                    Board-certified doctors and medical professionals
                                </Text>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Final CTA Section */}
                <View style={homeStyles.ctaSection}>
                    <Text style={homeStyles.ctaTitle}>Ready to Get Started?</Text>
                    <Text style={homeStyles.ctaSubtitle}>
                        Join thousands of patients who trust HOUSECARE for their healthcare needs
                    </Text>
                    
                    <View style={homeStyles.ctaButtons}>
                        <TouchableOpacity 
                            style={homeStyles.loginButton}
                            onPress={() => router.push('/login')}
                        >
                            <Text style={homeStyles.loginButtonText}>Login</Text>
                        </TouchableOpacity>
                        
                        <TouchableOpacity 
                            style={homeStyles.registerButton}
                            onPress={() => router.push('/register')}
                        >
                            <Text style={homeStyles.registerButtonText}>Create Account</Text>
                        </TouchableOpacity>
                    </View>
                </View>

            </ScrollView>
            {/* <CustomTabBar /> */}
        </SafeAreaView>
    );
}

const homeStyles = StyleSheet.create({
    scrollContainer: {
        flexGrow: 1,
        backgroundColor: '#E6FFFA',
    },
    heroSection: {
        paddingVertical: 30,
        paddingHorizontal: 20,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
    },
    heroContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    heroText: {
        flex: 1,
        paddingRight: 20,
    },
    welcomeText: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#065F46',
        marginBottom: 10,
    },
    tagline: {
        fontSize: 16,
        color: '#065F46',
        lineHeight: 22,
        marginBottom: 25,
    },
    doctorsImage: {
        width: 200,
        height: 200,
    },
    ctaButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FF9E67',
        paddingVertical: 12,
        paddingHorizontal: 25,
        borderRadius: 25,
        alignSelf: 'flex-start',
    },
    ctaButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
        marginRight: 8,
    },
    servicesSection: {
        padding: 30,
        backgroundColor: 'white',
    },
    sectionTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#065F46',
        textAlign: 'center',
        marginBottom: 8,
    },
    sectionSubtitle: {
        fontSize: 16,
        color: '#6B7280',
        textAlign: 'center',
        marginBottom: 30,
    },
    servicesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    serviceCard: {
        width: '48%',
        backgroundColor: '#F0FDF4',
        padding: 20,
        borderRadius: 15,
        alignItems: 'center',
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
    },
    serviceIcon: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: 'white',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    serviceTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#065F46',
        textAlign: 'center',
        marginBottom: 8,
    },
    serviceDescription: {
        fontSize: 12,
        color: '#6B7280',
        textAlign: 'center',
        lineHeight: 16,
    },
    aboutSection: {
        padding: 30,
    },
    aboutContent: {
        alignItems: 'center',
    },
    aboutTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 15,
    },
    aboutText: {
        fontSize: 16,
        color: 'white',
        textAlign: 'center',
        lineHeight: 24,
        marginBottom: 25,
    },
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
        marginBottom: 25,
    },
    statItem: {
        alignItems: 'center',
    },
    statNumber: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 5,
    },
    statLabel: {
        fontSize: 12,
        color: 'white',
        opacity: 0.9,
    },
    aboutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        paddingVertical: 12,
        paddingHorizontal: 25,
        borderRadius: 25,
    },
    aboutButtonText: {
        color: '#FF9E67',
        fontSize: 16,
        fontWeight: 'bold',
        marginRight: 8,
    },
    featuresSection: {
        padding: 30,
        backgroundColor: 'white',
    },
    featuresList: {
        marginTop: 20,
    },
    featureItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 25,
    },
    featureText: {
        flex: 1,
        marginLeft: 15,
    },
    featureTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#065F46',
        marginBottom: 5,
    },
    featureDescription: {
        fontSize: 14,
        color: '#6B7280',
        lineHeight: 20,
    },
    ctaSection: {
        padding: 40,
        backgroundColor: '#F0FDF4',
        alignItems: 'center',
    },
    ctaTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#065F46',
        marginBottom: 10,
        textAlign: 'center',
    },
    ctaSubtitle: {
        fontSize: 16,
        color: '#6B7280',
        textAlign: 'center',
        marginBottom: 30,
        lineHeight: 22,
    },
    ctaButtons: {
        flexDirection: 'row',
        justifyContent: 'center',
        width: '100%',
    },
    loginButton: {
        backgroundColor: '#FF9E67',
        paddingVertical: 12,
        paddingHorizontal: 30,
        borderRadius: 25,
        marginHorizontal: 10,
    },
    loginButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
    registerButton: {
        backgroundColor: '#10B981',
        paddingVertical: 12,
        paddingHorizontal: 30,
        borderRadius: 25,
        marginHorizontal: 10,
    },
    registerButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
});




