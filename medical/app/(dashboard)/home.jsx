
import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, SafeAreaView } from 'react-native';
// import { CustomHeader, CustomTabBar } from './_layout'; 
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import doctor from '../../assets/doctor.png'
import { LinearGradient } from 'expo-linear-gradient';
import ThemedHeader from "../../components/ThemedHeader";

export default function Home() {
    const router = useRouter();

    
    const isLoggedIn = true;

    const quickActions = [
        {
            icon: 'medical-outline',
            title: 'Find Specialists',
            description: 'Book with top medical specialists',
            route: '/specialists',
            color: '#10B981'
        },
        // {
        //     icon: 'calendar-outline',
        //     title: 'My Appointments',
        //     description: 'View and manage your bookings',
        //     route: '/doctorConsultations',
        //     color: '#3B82F6'
        // },
        // {
        //     icon: 'chatbubble-outline',
        //     title: 'Chat with Doctors',
        //     description: 'Get instant medical advice',
        //     route: '/chatScreen',
        //     color: '#8B5CF6'
        // },
        {
            icon: 'document-text-outline',
            title: 'Medical Records',
            description: 'Access your health history',
            route: '/doctors',
            color: '#F59E0B'
        }
    ];

    const specialties = [
        {
            id: 'cardiology',
            name: 'Cardiology',
            icon: 'heart-outline',
            doctors: 25,
            color: '#EF4444'
        },
        {
            id: 'neurology',
            name: 'Neurology',
            icon: 'brain-outline',
            doctors: 18,
            color: '#8B5CF6'
        },
        {
            id: 'pediatrics',
            name: 'Pediatrics',
            icon: 'happy-outline',
            doctors: 32,
            color: '#06B6D4'
        },
        {
            id: 'dermatology',
            name: 'Dermatology',
            icon: 'body-outline',
            doctors: 15,
            color: '#10B981'
        }
    ];

    const recentDoctors = [
        {
            id: '1',
            name: 'Dr. Sarah Johnson',
            specialty: 'Cardiologist',
            // rating: 4.8,
            image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face'
        },
        {
            id: '2',
            name: 'Dr. Michael Chen',
            specialty: 'Neurologist',
            // rating: 4.9,
            image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=150&h=150&fit=crop&crop=face'
        }
    ];

    if (!isLoggedIn) {
   
        return (
            <SafeAreaView style={{ flex: 1, backgroundColor: '#E6FFFA' }}>
                <CustomHeader />
                <ScrollView contentContainerStyle={homeStyles.scrollContainer}>
              
                </ScrollView>
                <CustomTabBar />
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#E6FFFA' }}>
             <ThemedHeader/>
            <ScrollView contentContainerStyle={homeStyles.scrollContainer}>
                
                {/* Welcome Section للمستخدم المسجل */}
                <LinearGradient
                    colors={['#9afef2dd', '#f8bb85da']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={homeStyles.heroSection}
                >
                    <View style={homeStyles.heroContent}>
                        <View style={homeStyles.heroText}>
                            <Text style={homeStyles.welcomeBack}>Welcome</Text>
                            <Text style={homeStyles.userGreeting}>
                                Ready to continue your healthcare journey?
                            </Text>
                            <View style={homeStyles.healthStats}>
                                <View style={homeStyles.statBadge}>
                                    <Ionicons name="calendar" size={16} color="#FF9E67" />
                                    <Text style={homeStyles.statText}>2 Upcoming</Text>
                                </View>
                                <View style={homeStyles.statBadge}>
                                    <Ionicons name="chatbubble" size={16} color="#FF9E67" />
                                    <Text style={homeStyles.statText}>1 Message</Text>
                                </View>
                            </View>
                        </View>
                        <Image
                            source={doctor}
                            style={homeStyles.doctorsImage}
                            resizeMode="contain"
                        />
                    </View>
                </LinearGradient>

                {/* Quick Actions Section */}
                <View style={homeStyles.section}>
                    <Text style={homeStyles.sectionTitle}>Quick Actions</Text>
                    <View style={homeStyles.quickActionsGrid}>
                        {quickActions.map((action, index) => (
                            <TouchableOpacity
                                key={index}
                                style={homeStyles.quickActionCard}
                                onPress={() => router.push(action.route)}
                            >
                                <View style={[homeStyles.actionIcon, { backgroundColor: action.color + '20' }]}>
                                    <Ionicons name={action.icon} size={28} color={action.color} />
                                </View>
                                <Text style={homeStyles.actionTitle}>{action.title}</Text>
                                <Text style={homeStyles.actionDescription}>{action.description}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* Specialties Section */}
                <View style={homeStyles.section}>
                    <View style={homeStyles.sectionHeader}>
                        <Text style={homeStyles.sectionTitle}>Medical Specialties</Text>
                        <TouchableOpacity onPress={() => router.push('/specialists')}>
                            <Text style={homeStyles.seeAllText}>See All</Text>
                        </TouchableOpacity>
                    </View>
                    <ScrollView 
                        horizontal 
                        showsHorizontalScrollIndicator={false}
                        style={homeStyles.specialtiesScroll}
                    >
                        {specialties.map((specialty, index) => (
                            <TouchableOpacity
                                key={specialty.id}
                                style={homeStyles.specialtyCard}
                                onPress={() => router.push(`/doctors/${specialty.id}`)}
                            >
                                <View style={[homeStyles.specialtyIcon, { backgroundColor: specialty.color + '20' }]}>
                                    <Ionicons name={specialty.icon} size={32} color={specialty.color} />
                                </View>
                                <Text style={homeStyles.specialtyName}>{specialty.name}</Text>
                                <Text style={homeStyles.specialtyDoctors}>{specialty.doctors} Doctors</Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                {/* Recent Doctors Section */}
                <View style={homeStyles.section}>
                    <View style={homeStyles.sectionHeader}>
                        <Text style={homeStyles.sectionTitle}>Recent Doctors</Text>
                        <TouchableOpacity onPress={() => router.push('/specialists')}>
                            <Text style={homeStyles.seeAllText}>See All</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={homeStyles.recentDoctorsList}>
                        {recentDoctors.map((doctor, index) => (
                            <TouchableOpacity
                                key={doctor.id}
                                style={homeStyles.doctorCard}
                                onPress={() => router.push(`doctors/doctorDetails`)}
                            >
                                <Image
                                    source={{ uri: doctor.image }}
                                    style={homeStyles.doctorImage}
                                />
                                <View style={homeStyles.doctorInfo}>
                                    <Text style={homeStyles.doctorName}>{doctor.name}</Text>
                                    <Text style={homeStyles.doctorSpecialty}>{doctor.specialty}</Text>
                                    <View style={homeStyles.ratingContainer}>
                                        {/* <Ionicons name="star" size={16} color="#FFD700" /> */}
                                        <Text style={homeStyles.ratingText}>{doctor.rating}</Text>
                                    </View>
                                </View>
                                <TouchableOpacity 
                                    style={homeStyles.chatButton}
                                    onPress={() => router.push('doctors/chatScreen')}
                                >
                                    <Ionicons name="chatbubble-ellipses" size={20} color="#3B82F6" />
                                </TouchableOpacity>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* Health Tips Section */}
                <LinearGradient
                    colors={['#f8bb85da', '#9afef2dd']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={homeStyles.healthTipsSection}
                >
                    <Text style={homeStyles.tipsTitle}>Health Tips</Text>
                    <View style={homeStyles.tipsContainer}>
                        <View style={homeStyles.tipItem}>
                            <Ionicons name="water-outline" size={24} color="white" />
                            <Text style={homeStyles.tipText}>Stay hydrated - drink 8 glasses daily</Text>
                        </View>
                        <View style={homeStyles.tipItem}>
                            <Ionicons name="walk-outline" size={24} color="white" />
                            <Text style={homeStyles.tipText}>30 minutes of exercise every day</Text>
                        </View>
                        <View style={homeStyles.tipItem}>
                            <Ionicons name="bed-outline" size={24} color="white" />
                            <Text style={homeStyles.tipText}>Get 7-8 hours of sleep nightly</Text>
                        </View>
                    </View>
                </LinearGradient>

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
        paddingVertical: 25,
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
    welcomeBack: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#065F46',
        marginBottom: 5,
    },
    userGreeting: {
        fontSize: 16,
        color: '#065F46',
        marginBottom: 15,
    },
    healthStats: {
        flexDirection: 'row',
        gap: 10,
    },
    statBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 15,
        gap: 5,
    },
    statText: {
        fontSize: 12,
        color: '#065F46',
        fontWeight: '500',
    },
    doctorsImage: {
        width: 120,
        height: 120,
    },
    section: {
        padding: 20,
        backgroundColor: 'white',
        marginTop: 1,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#065F46',
    },
    seeAllText: {
        fontSize: 14,
        color: '#FF9E67',
        fontWeight: '600',
    },
    quickActionsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: 15,
    },
    quickActionCard: {
        width: '48%',
        backgroundColor: '#F8FAFC',
        padding: 20,
        borderRadius: 15,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
    },
    actionIcon: {
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
    },
    actionTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#065F46',
        textAlign: 'center',
        marginBottom: 5,
    },
    actionDescription: {
        fontSize: 12,
        color: '#6B7280',
        textAlign: 'center',
        lineHeight: 16,
    },
    specialtiesScroll: {
        marginHorizontal: -5,
    },
    specialtyCard: {
        width: 120,
        backgroundColor: '#F0FDF4',
        padding: 15,
        borderRadius: 15,
        alignItems: 'center',
        marginHorizontal: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
    },
    specialtyIcon: {
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
    },
    specialtyName: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#065F46',
        textAlign: 'center',
        marginBottom: 5,
    },
    specialtyDoctors: {
        fontSize: 12,
        color: '#6B7280',
        textAlign: 'center',
    },
    recentDoctorsList: {
        gap: 15,
    },
    doctorCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F8FAFC',
        padding: 15,
        borderRadius: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3.84,
        elevation: 5,
    },
    doctorImage: {
        width: 50,
        height: 50,
        borderRadius: 25,
        marginRight: 15,
    },
    doctorInfo: {
        flex: 1,
    },
    doctorName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#065F46',
        marginBottom: 2,
    },
    doctorSpecialty: {
        fontSize: 14,
        color: '#6B7280',
        marginBottom: 5,
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    ratingText: {
        fontSize: 14,
        color: '#065F46',
        fontWeight: '500',
    },
    chatButton: {
        padding: 10,
        backgroundColor: '#EFF6FF',
        borderRadius: 10,
    },
    healthTipsSection: {
        padding: 25,
        marginTop: 1,
    },
    tipsTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 15,
        textAlign: 'center',
    },
    tipsContainer: {
        gap: 12,
    },
    tipItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        padding: 15,
        borderRadius: 10,
        gap: 12,
    },
    tipText: {
        fontSize: 14,
        color: 'white',
        fontWeight: '500',
        flex: 1,
    },
});