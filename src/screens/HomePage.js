import React from 'react';
import { ScrollView, View, Text, StatusBar, TouchableOpacity, Image, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import { styles } from './HomePage.styles';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

FontAwesome.loadFont();

export const HomePage = () => {
  const navigation = useNavigation();
  const { logout, user } = useAuth();

  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => {
            setTimeout(async () => {
              try {
                await logout();
              } catch (error) {
                console.error('Logout error:', error);
              }
            }, 100);
          },
        },
      ]
    );
  };
  const paidAds = [
    {
      id: '1',
      icon: '🔱',
      title:
        'Join Kal Bhairav Mahaabbiyaan to raise voice for free health education and legal services without insurance',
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
      id: '6',
      icon: '💼',
      title: 'Find a Job.',
      onPress: () => console.log('Job search pressed'),
    },
    {
      id: '7',
      icon: '🏠',
      title: 'Find Apartment or House for Sale or Rent.',
      onPress: () => console.log('Property pressed'),
    },
    {
      id: '8',
      icon: '🛒',
      title: 'Do Online Shopping.',
      onPress: () => console.log('Online shopping pressed'),
    },
    {
      id: '9',
      icon: '💸',
      title: 'Send Money to Any Country / Bring Money from Any Country.',
      onPress: () => console.log('Remittance pressed'),
    },
    {
      id: '10',
      icon: '💲',
      title: '$Sewa & Sapati',
      onPress: () => console.log('Sewa & Sapati pressed'),
    },
    {
      id: '11',
      icon: '🚁',
      title: 'Rent Car, Bus, Helicopter, Driver, Pilot',
      onPress: () => console.log('Rentals pressed'),
    },
    {
      id: '12',
      icon: '🛡️',
      title: 'Buy Health, Car and Bike insurance',
      onPress: () => console.log('Insurance pressed'),
    },
  ];

  const socialPlatforms = [
    {
      id: 'youtube',
      icon: 'youtube-play',
      bgColor: '#FF0000',
      iconColor: '#FFFFFF',
      onPress: () => console.log('YouTube pressed'),
    },
    {
      id: 'instagram',
      icon: 'instagram',
      bgColor: '#C13584',
      iconColor: '#FFFFFF',
      onPress: () => console.log('Instagram pressed'),
    },
    {
      id: 'facebook',
      icon: 'facebook',
      bgColor: '#1877F2',
      iconColor: '#FFFFFF',
      onPress: () => console.log('Facebook pressed'),
    },
    {
      id: 'whatsapp',
      icon: 'whatsapp',
      bgColor: '#25D366',
      iconColor: '#FFFFFF',
      onPress: () => console.log('WhatsApp pressed'),
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        bounces={true}
        stickyHeaderIndices={[0]}
        contentContainerStyle={styles.scrollContent}>
        
        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.profileSection}>
            <View style={styles.profileLeft}>
              <Image
                source={{ uri: 'https://randomuser.me/api/portraits/men/32.jpg' }}
                style={styles.profileImage}
              />
              <View>
                <Text style={styles.profileGreeting}>Namaste 👋</Text>
                <Text style={styles.profileText}>{user ? user.name : 'Admin'}</Text>
              </View>
            </View>
            <View style={styles.profileRight}>
              <TouchableOpacity style={styles.iconButton}>
                <Image
                  source={{ uri: 'https://img.icons8.com/ios-filled/50/ffffff/appointment-reminders.png' }}
                  style={styles.iconImage}
                />
              </TouchableOpacity>
              <TouchableOpacity style={styles.iconButton} onPress={handleLogout}>
                <Image
                  source={{ uri: 'https://img.icons8.com/ios-filled/50/ffffff/logout-rounded-left.png' }}
                  style={styles.iconImage}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Hero Banner */}
        <View style={styles.heroBanner}>
          <View style={styles.heroTextBlock}>
            <Text style={styles.heroLabel}>Kalki Sena Drive</Text>
            <Text style={styles.heroTitle}>Drive Together. Rise Together.</Text>
            <Text style={styles.heroSubtitle}>
              Discover services, opportunities, and support crafted for our drivers and community.
            </Text>
          </View>
          <Image
            source={require('../../assets/images/Kalki_sena_logo_simple.png')}
            style={styles.heroEmblem}
            resizeMode="contain"
          />
        </View>

        {/* Facebook Button */}
        <View style={styles.facebookSection}>
          <TouchableOpacity style={styles.facebookButton}>
            <FontAwesome name="facebook-square" style={styles.facebookIconSymbol} />
            <Text style={styles.facebookText}>Like our Facebook page</Text>
          </TouchableOpacity>
        </View>
        
        {/* Paid Advertising Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Paid advertising for third party</Text>
          {paidAds.map((ad) => (
            <TouchableOpacity key={ad.id} style={styles.adCard} onPress={ad.onPress}>
              <View style={styles.cardLeft}>
                <View style={styles.cardIconWrapperGold}>
                  <Text style={styles.adIcon}>{ad.icon}</Text>
                </View>
              </View>
              <View style={styles.cardContent}>
                <Text style={styles.cardTitle}>{ad.title}</Text>
              </View>
              <View style={styles.cardArrow}>
                <FontAwesome name="angle-right" style={styles.adArrow} />
              </View>
            </TouchableOpacity>
          ))}
        </View>
        
        {/* Our Services Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Our services</Text>
          {services.map((service) => (
            <TouchableOpacity key={service.id} style={styles.serviceCard} onPress={service.onPress}>
              <View style={styles.cardLeft}>
                <View style={styles.cardIconWrapperBlue}>
                  <Text style={styles.serviceIcon}>{service.icon}</Text>
                </View>
              </View>
              <View style={styles.cardContent}>
                <Text style={styles.cardTitleAlt}>{service.title}</Text>
              </View>
              <View style={styles.cardArrow}>
                <FontAwesome name="angle-right" style={styles.serviceArrow} />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.socialSection}>
          <Text style={styles.socialHeading}>Stay connected</Text>
          <View style={styles.socialRow}>
            {socialPlatforms.map((platform) => (
              <TouchableOpacity
                key={platform.id}
                style={[styles.socialButton, { backgroundColor: platform.bgColor }]}
                onPress={platform.onPress}
                activeOpacity={0.85}
              >
                <FontAwesome name={platform.icon} style={[styles.socialIcon, { color: platform.iconColor }]} />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.bottomSpacingLarge} />
      </ScrollView>
    </SafeAreaView>
  );
};
