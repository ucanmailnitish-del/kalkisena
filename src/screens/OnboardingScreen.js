import React from 'react';
import { View, Text, TouchableOpacity, StatusBar, StyleSheet, ScrollView, Platform, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

// Safe font family helper
const getFont = (fontName) => {
  try {
    if (Platform.OS === 'ios' || Platform.OS === 'android') {
      return fontName;
    }
  } catch (error) {
    console.warn('Font loading error:', error);
  }
  return undefined;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#050B18',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  inner: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 10,
  },
  heroSection: {
    alignItems: 'center',
    marginBottom: 16,
  },
 
  logoImage: {
    width: '95%',
    height: 200,
    resizeMode: 'contain',
  },
  textSection: {
    alignItems: 'center',
    marginBottom: 48,
  },
  appTitle: {
    fontSize: 24,
    color: '#E8AE29',
    fontFamily: getFont('Poppins-Bold'),
    marginBottom: 8,
    textAlign: 'center',
  },
  descriptionText: {
    fontSize: 15,
    color: '#D1D5DB',
    lineHeight: 24,
    fontFamily: getFont('Poppins-Regular'),
    textAlign:'justify'
  },
  buttonContainer: {
    width: '100%',
    gap: 16,
  },
  createAccountButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 8,
    height: 54,
    justifyContent: 'center',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 8,
  },
  createAccountText: {
    color: '#FFFFFF',
    fontSize: 16,
    textAlign: 'center',
    fontFamily: getFont('Poppins-Medium'),
    letterSpacing: 0.2,
  },
  loginButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#3B82F6',
    borderRadius: 8,
    height: 54,
    justifyContent: 'center',
  },
  loginText: {
    color: '#FFFFFF',
    fontSize: 16,
    textAlign: 'center',
    fontFamily: getFont('Poppins-Medium'),
    letterSpacing: 0.2,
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
      <StatusBar barStyle="light-content" backgroundColor="#050B18" />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces>
        <View style={styles.inner}>
          <View style={styles.heroSection}>
           
            <Image
              source={require('../../assets/images/Kalki_sena_logo.png')}
              style={styles.logoImage}
            />
          </View>

          <View style={styles.textSection}>
            <Text style={styles.appTitle}>Kalki Sena Drive</Text>
            <Text style={styles.descriptionText}>
              
South Asia’s first super app will primarily be used as a taxi, motorcycle ride, and food delivery platform. The profits from this company will be used to operate 100–200 free clinics across the valley to prevent the early arrival of the post-antibiotic era in Nepal and save hundreds of thousands of lives every year. It will also fund research by the Kalkisum Research and Training Center, aiming to make one Nepali rupee equal to twenty-five Indian rupees. This transformation will help provide free healthcare, education, and legal services to 30 million Nepalis without requiring any insurance payments.
            </Text>
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.createAccountButton}
              onPress={handleCreateAccount}
              activeOpacity={0.85}>
              <Text style={styles.createAccountText}>Create an Account</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.loginButton}
              onPress={handleLogin}
              activeOpacity={0.85}>
              <Text style={styles.loginText}>Log In</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
