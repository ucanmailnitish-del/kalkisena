import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  StyleSheet,
  Image,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { CarLogo } from '../components/CarLogo';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  statusBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  time: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    fontFamily: 'Poppins-Bold',
  },
  statusIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusIcon: {
    fontSize: 16,
    marginLeft: 4,
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nepaliText: {
    fontSize: 18,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 40,
    fontWeight: '500',
    fontFamily: 'Poppins-Medium',
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  manImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 20,
  },
  carLogo: {
    alignItems: 'center',
  },
  kalkiSenaText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 2,
    marginBottom: 8,
    fontFamily: 'Poppins-Bold',
  },
  driveText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 3,
    marginBottom: 8,
    fontFamily: 'Poppins-Bold',
  },
  appTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFD700',
    textAlign: 'center',
    marginBottom: 40,
    fontFamily: 'Poppins-Bold',
  },
  descriptionContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 20,
    marginBottom: 40,
  },
  descriptionText: {
    fontSize: 16,
    color: '#FFFFFF',
    lineHeight: 24,
    textAlign: 'left',
    fontFamily: 'Poppins-Regular',
  },
  buttonContainer: {
    width: '100%',
    paddingHorizontal: 20,
  },
  createAccountButton: {
    backgroundColor: '#2563EB',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    marginBottom: 16,
    shadowColor: '#2563EB',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  createAccountText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    fontFamily: 'Poppins-Bold',
  },
  loginButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  loginText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    fontFamily: 'Poppins-Bold',
  },
});

export const OnboardingScreen = () => {
  const navigation = useNavigation();

  const handleCreateAccount = () => {
    navigation.navigate('Signup');
  };

  const handleLogin = () => {
    navigation.navigate('Login');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
    

      {/* Main Content */}
      <View style={styles.content}>
        {/* Nepali Text */}
        <Text style={styles.nepaliText}>
          १ नेरु – २५ भारु बनाउनलाई
        </Text>

        {/* Logo Section */}
        <View style={styles.logoSection}>
          <View style={styles.logoContainer}>
            {/* Man Image */}
            <Image
              source={{ uri: 'https://via.placeholder.com/80x80/4A4A4A/FFFFFF?text=👤' }}
              style={styles.manImage}
            />
            
            {/* Car Logo */}
            <View style={styles.carLogo}>
              {/* Car Graphic */}
              <CarLogo />
              
              {/* KALKI SENA Text */}
              <Text style={styles.kalkiSenaText}>KALKI SENA</Text>
              
              {/* Horizontal Line */}
              <View style={{
                width: 200,
                height: 2,
                backgroundColor: '#00BFFF',
                marginBottom: 8,
              }} />
              
              {/* DRIVE Text */}
              <Text style={styles.driveText}>DRIVE</Text>
            </View>
          </View>
          
          {/* App Title */}
          <Text style={styles.appTitle}>Kalki Sena Drive</Text>
        </View>

        {/* Description */}
        <View style={styles.descriptionContainer}>
          <Text style={styles.descriptionText}>
            South Asia's first super app will primarily be used as a taxi, motorcycle ride, and food delivery platform. The profits from this company will be used to operate 100-200 free clinics across the valley to prevent the early arrival of the post-antibiotic era in Nepal and save hundreds of thousands of lives every year. It will also fund research by the Kalkiism Research and Training Center, aiming to make one Nepali rupee equal to twenty-five Indian rupees. This transformation will help provide free healthcare without requiring any insurance payments.
          </Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.createAccountButton} onPress={handleCreateAccount}>
            <Text style={styles.createAccountText}>Create an account</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
            <Text style={styles.loginText}>Log In</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};
