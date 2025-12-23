// components/GradientBackHeader.jsx

import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons'; 
import { LinearGradient } from 'expo-linear-gradient'; 


const APP_LOGO = require('../assets/logo.png'); 

const GradientBackHeader = () => {
    const insets = useSafeAreaInsets();
    const router = useRouter();
    
    // الألوان المستخدمة في التدرج (من التركوازي الفاتح إلى البرتقالي الفاتح)
    const gradientColors = ['#91E7E5', '#AAE8B1', '#FFC77A']; // تركوازي - أخضر فاتح - برتقالي فاتح
    
    return (
        // تطبيق التدرج اللوني على شريط التنقل بالكامل
        <LinearGradient
            colors={gradientColors} 
            start={{ x: 0, y: 0 }} // البدء من اليسار العلوي
            end={{ x: 1, y: 0 }} // الانتهاء في اليمين (تدرج أفقي)
            style={[styles.headerWrapper, { paddingTop: insets.top + 10 }]} // إضافة مسافة علوية لـ SafeArea
        >
            <View style={styles.contentContainer}>
                {/* 1. زر الرجوع للخلف */}
                <TouchableOpacity 
                    style={styles.backButton}
                    onPress={() => router.back()} // الدالة التي تعيد المستخدم إلى الشاشة السابقة
                >
                    <Ionicons name="arrow-back" size={30} color="#FF9E63" /> 
                    {/* ملاحظة: استخدمت لون برتقالي #FF9E63 ليتناسب مع السهم الظاهر في الصورة المرفقة */}
                </TouchableOpacity>

                {/* 2. الشعار في المنتصف اليميني */}
                <View style={styles.logoContainer}>
                    <Image source={APP_LOGO} style={styles.logo} resizeMode="contain" />
                </View>
                
                {/* 3. Placeholder لإبقاء السهم في أقصى اليسار */}
                <View style={styles.placeholder} /> 
            </View>
        </LinearGradient>
    );
};

export default GradientBackHeader;


// ----------------------------------------------
// ** التنسيقات (Styles) **
// ----------------------------------------------
const styles = StyleSheet.create({
    headerWrapper: {
        paddingHorizontal: 15,
        paddingBottom: 10,
        // لا يوجد ارتفاع ثابت هنا، سيتحدد بواسطة insets.top
    },
    contentContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 45, // ارتفاع ثابت لمنطقة المحتوى
    },
    backButton: {
        padding: 5,
        // لا يوجد تدرج لوني على الزر نفسه، بل على الخلفية
    },
    logoContainer: {
        position: 'absolute',
        right: 0, // وضع الشعار في أقصى اليمين
        top: 0,
        bottom: 0,
        justifyContent: 'center',
        alignItems: 'flex-end',
    },
    logo: {
        width: 120, 
        height: 80,
        marginRight: 10,
    },
    placeholder: {
        width: 120,
    },
});