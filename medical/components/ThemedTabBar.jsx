// components/ThemedTabBar.jsx

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

const GRADIENT_COLORS = ['#91E7E5', '#AAE8B1', '#FFC77A'];

const ThemedTabBar = () => {
    const insets = useSafeAreaInsets();
    const router = useRouter();

    const navigateTo = (path) => {
        console.log("Navigating to:", path);
        router.push(path);
    };

    
    const TabButton = ({ iconName, label, path, isFocused }) => (
        <TouchableOpacity 
            style={styles.tabButton} 
            onPress={() => navigateTo(path)}
        >
            <Ionicons 
                name={iconName} 
                size={26} 
               
                color={isFocused ? '#000' : '#333'} 
            />
            <Text style={[styles.tabLabel, isFocused && styles.tabLabelFocused]}>
                {label}
            </Text>
        </TouchableOpacity>
    );

    // --- مكون الزر المركزي البارز (Home) ---
    const HomeButton = ({ path }) => (
        // حاوية الزر البارز (لإضافة التظليل)
        <View style={styles.homeButtonContainer}> 
            {/* الزر الفعلي ذو الخلفية الدائرية البرتقالية */}
            <TouchableOpacity 
                style={styles.homeButton}
                onPress={() => navigateTo(path)} 
            >
                <Ionicons name="home" size={32} color="white" />
            </TouchableOpacity>
        </View>
    );

    return (
        // 1. تطبيق التدرج اللوني على الشريط بأكمله
        <LinearGradient
            colors={GRADIENT_COLORS} 
            start={{ x: 0, y: 0 }} 
            end={{ x: 1, y: 0 }} 
            style={[styles.tabBarWrapper, { paddingBottom: insets.bottom + 5 }]}
        >
            {/* 2. حاوية الأزرار */}
            <View style={styles.tabBarContent}>
                
                {/* 1. Profile Button */}
                <TabButton 
                    iconName="person-circle-outline" 
                    label="Abaout" 
                    path="(dashboard)/about" 
                    isFocused={false} 
                />

                {/* 2. Home Button (الزر البارز) */}
                <HomeButton path="/home" />

                {/* 3. Alerts Button */}
                <TabButton 
                    iconName="ellipsis-horizontal" 
                    label="Specialists" 
                    path="(dashboard)/specialists" 
                    isFocused={false}
                />
            </View>
            
            {/* مؤشر التمرير (الخط الرمادي في الصورة) */}
            <View style={styles.scrollIndicator} />
        </LinearGradient>
    );
};

export default ThemedTabBar;


const styles = StyleSheet.create({
    tabBarWrapper: {
       
        height: 70, 
        width: '100%',
        paddingHorizontal: 15,
        justifyContent: 'flex-start',
        
      
        shadowColor: "#000",
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 8,
    },
    tabBarContent: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        height: 55,
    },

    tabButton: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 5,
    },
    tabLabel: {
        fontSize: 12,
        marginTop: 3,
        color: '#333', 
        fontWeight: '500',
    },
    tabLabelFocused: {
     
    },

 
    homeButtonContainer: {
        width: 70, 
        height: 70,
        borderRadius: 35,
        backgroundColor: 'transparent', 
       
        transform: [{ translateY: -15 }], 
        justifyContent: 'center',
        alignItems: 'center',
        
        
        shadowColor: "#FF9E63",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.8,
        shadowRadius: 5,
        elevation: 10,
    },
    homeButton: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#FF9E63', 
        justifyContent: 'center',
        alignItems: 'center',
    },
    
    scrollIndicator: {
        height: 4,
        width: '40%',
        backgroundColor: 'rgba(0, 0, 0, 0.3)', 
        borderRadius: 2,
        alignSelf: 'center',
        marginTop: 5,
        marginBottom: 5,
    },
});