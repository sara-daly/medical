// components/ThemedHeader.jsx

import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Modal, Image, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons'; 
import { LinearGradient } from 'expo-linear-gradient'; 
import { useUser } from '../hooks/useUser';


const APP_LOGO = require('../assets/logo.png'); 

const SCREEN_WIDTH = Dimensions.get('window').width;


const SideMenu = ({ isVisible, onClose, handleUserLogout }) => {
    const router = useRouter();
    
    const menuItems = [
        { name: 'About Us', icon: 'information-circle-outline', path: '/about' },
        { name: 'Profile', icon: 'person-outline', path: '/consultations' },
        { name: 'Privacy Policy', icon: 'shield-checkmark-outline', path: '/privacy' },
    ];

    const handleNavigation = (path) => {
        onClose(); 
        router.push(path);
    };

    return (
        <Modal
            animationType="fade" 
            transparent={true}
            visible={isVisible}
            onRequestClose={onClose}
        >
   
            <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={onClose}>
              
                <View style={styles.sideMenuContainer} onStartShouldSetResponder={() => true}>
                    
                  
                    <View style={styles.sideMenuHeader}>
                        <Image source={APP_LOGO} style={styles.sideMenuLogo} resizeMode="contain" />
                        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                            <Ionicons name="close" size={28} color="#000" />
                        </TouchableOpacity>
                    </View>

                    {/* قائمة العناصر */}
                    <View style={styles.sideMenuItems}>
                        {menuItems.map((item) => (
                            <TouchableOpacity
                                key={item.name}
                                style={styles.menuItem}
                                onPress={() => handleNavigation(item.path)}
                            >
                                <Ionicons name={item.icon} size={24} color="#4caf50" style={styles.menuIcon} />
                                <Text style={styles.menuItemText}>{item.name}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* زر تسجيل الخروج */}
                    <TouchableOpacity onPress={handleUserLogout} style={styles.logoutButton}>
                        <Ionicons name="log-out-outline" size={24} color="white" />
                        <Text style={styles.logoutButtonText}>Log Out</Text>
                    </TouchableOpacity>
                </View>
            </TouchableOpacity>
        </Modal>
    );
};


const ThemedHeader = ({ title = "HouseCare" }) => {
    const insets = useSafeAreaInsets();
    const router = useRouter();
    const [isMenuVisible, setIsMenuVisible] = useState(false);
    
    const { logout } = useUser(); 

    const handleUserLogout = () => {
        setIsMenuVisible(false);
        
        logout(); 
        console.log("User Logged Out!"); 
     
    };


    const gradientColors = ['#91E7E5', '#AAE8B1', '#FFC77A']; 

    return (
        
        <LinearGradient
            colors={gradientColors} 
            start={{ x: 0, y: 0 }} 
            end={{ x: 1, y: 0 }} 
            style={[styles.headerWrapper, { paddingTop: insets.top + 10 }]}
        >
            <View style={styles.contentContainer}>
                
                <TouchableOpacity 
                    style={styles.menuIconContainer}
                    onPress={() => setIsMenuVisible(true)}
                >
                  
                    <Ionicons name="list" size={30} color="#FF9E63" /> 
                </TouchableOpacity>

    
                <View style={styles.titleContainer}>
                   
                    <Image source={APP_LOGO} style={styles.logo} resizeMode="contain" />
                </View>
                
             
                <View style={styles.rightPlaceholder} /> 
            </View>

            <SideMenu 
                isVisible={isMenuVisible} 
                onClose={() => setIsMenuVisible(false)} 
                handleUserLogout={handleUserLogout} 
            />
        </LinearGradient>
    );
};

export default ThemedHeader;



const styles = StyleSheet.create({
    headerWrapper: {
        paddingHorizontal: 15,
        paddingBottom: 10,
    },
    contentContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 40, 
    },
    titleContainer: {
        flex: 1,
        alignItems: 'center',
    },
    logo: {
        width: 120,
        height: 70,
        marginLeft:240,
    },
    rightPlaceholder: {
        width: 40, 
    },

  
    menuIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
      
    },

    
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
    },
    sideMenuContainer: {
        width: SCREEN_WIDTH * 0.75, 
        height: '100%',
        backgroundColor: '#fff', 
        paddingHorizontal: 20,
        paddingVertical: 50,
    },
    sideMenuHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 40,
    },
    sideMenuLogo: {
        width: 120,
        height: 70,
        // marginLeft:100,
    },
    closeButton: {
        padding: 5,
    },
    sideMenuItems: {
        flex: 1,
        marginTop: 20,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    menuIcon: {
        marginRight: 15,
        color: '#4caf50', 
    },
    menuItemText: {
        fontSize: 18,
        color: '#333',
        fontWeight: '500',
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#ff4d4d', 
        padding: 15,
        borderRadius: 10,
        justifyContent: 'center',
        marginTop: 30,
    },
    logoutButtonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
        marginLeft: 10,
    },
});