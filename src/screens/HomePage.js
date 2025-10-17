import React from 'react';
import {
  ScrollView,
  View,
  Text,
  StatusBar,
  TouchableOpacity,
  Image,
  Alert,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import { styles } from './HomePage.styles';

export const HomePage = () => {
  const navigation = useNavigation();
  const { logout, user } = useAuth();

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: logout },
      ]
    );
  };
  const paidAds = [
    {
      id: '1',
      icon: 'Ψ',
      title: 'Pay 251+1000 to get free clinic treatment for 2 year minimum and for life maximum.',
      onPress: () => navigation.navigate('KRTCScreen'),
    },
    {
      id: '2',
      icon: '$♡',
      title: 'पांच वर्षमा कसरी १ नेरु = २५ भारु हुन्छ ?',
      onPress: () => navigation.navigate('DonateEconomistsScreen'),
    },
    {
      id: '3',
      icon: '👥',
      title: 'सत्ययुग समाज पार्टी को भोट किन्नु होस् ।',
      onPress: () => navigation.navigate('SatyayugPartyScreen'),
    },
    {
      id: '4',
      icon: '+',
      title: 'Do referral and make money',
      onPress: () => console.log('Referral pressed'),
    },
    {
      id: '5',
      icon: '📋',
      title: 'Do national and in college/university survey',
      onPress: () => console.log('Survey pressed'),
    },
  ];

  const services = [
    {
      id: '1',
      icon: '👤',
      title: 'Kalki sena driver registration',
      onPress: () => navigation.navigate('DriverBenefitsScreen'),
    },
    {
      id: '2',
      icon: '🚕',
      title: 'Find Taxi, Bike, or Passenger.',
      onPress: () => navigation.navigate('DriverBenefitsScreen'),
    },
    {
      id: '3',
      icon: '📦',
      title: 'Food and goods delivery',
      onPress: () => console.log('Delivery pressed'),
    },
    {
      id: '4',
      icon: '🔄',
      title: 'Buy & Sell Used Items.',
      onPress: () => console.log('Buy & Sell pressed'),
    },
    {
      id: '5',
      icon: '🔐',
      title: 'Login / Sign Up',
      onPress: () => navigation.navigate('Login'),
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        bounces={true}>
        
        {/* Header Section */}
        <View style={styles.header}>
          
              {/* Profile Section */}
              <View style={styles.profileSection}>
                <View style={styles.profileLeft}>
                  <Image
                    source={{ uri: 'https://via.placeholder.com/50x50/4CAF50/FFFFFF?text=👤' }}
                    style={styles.profileImage}
                  />
                  <Text style={styles.profileText}>
                    {user ? user.name : 'Admin'} {'>'}
                  </Text>
                </View>

                <View style={styles.profileRight}>
                  <TouchableOpacity style={styles.notificationButton}>
                    <Text style={styles.notificationIcon}>🔔</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
                    <Text style={styles.logoutIcon}>🚪</Text>
                  </TouchableOpacity>
                </View>
              </View>
        </View>
        
        {/* App Logo Section */}
        <View style={styles.logoSection}>
          <View style={styles.logoContainer}>
            <View style={styles.carIcon}>
              <Text style={styles.carText}>🚗</Text>
            </View>
            <Text style={styles.appTitle}>KALKI SENA</Text>
            <Text style={styles.appSubtitle}>DRIVE</Text>
          </View>
        </View>
        
        {/* Facebook Button */}
        <View style={styles.facebookSection}>
          <TouchableOpacity style={styles.facebookButton}>
            <Text style={styles.facebookIcon}>f</Text>
            <Text style={styles.facebookText}>Like our Facebook page</Text>
          </TouchableOpacity>
        </View>
        
        {/* Paid Advertising Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Paid advertising for third party:</Text>
          {paidAds.map((ad) => (
            <TouchableOpacity key={ad.id} style={styles.adCard} onPress={ad.onPress}>
              <Text style={styles.adIcon}>{ad.icon}</Text>
              <Text style={styles.adText}>{ad.title}</Text>
              <Text style={styles.adArrow}>→</Text>
            </TouchableOpacity>
          ))}
        </View>
        
        {/* Our Services Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Our services :</Text>
          {services.map((service) => (
            <TouchableOpacity 
              key={service.id} 
              style={styles.serviceCard}
              onPress={service.onPress}>
              <Text style={styles.serviceIcon}>{service.icon}</Text>
              <Text style={styles.serviceText}>{service.title}</Text>
              <Text style={styles.serviceArrow}>→</Text>
            </TouchableOpacity>
          ))}
        </View>
        
            {/* Bottom spacing */}
            <View style={styles.bottomSpacing} />
          </ScrollView>
    </SafeAreaView>
  );
};
