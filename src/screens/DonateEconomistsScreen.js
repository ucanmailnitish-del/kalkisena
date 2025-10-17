import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backArrow: {
    fontSize: 20,
    color: '#FFFFFF',
    marginRight: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  descriptionText: {
    fontSize: 16,
    color: '#FFFFFF',
    lineHeight: 24,
    marginBottom: 32,
  },
  buttonContainer: {
    marginBottom: 16,
  },
  actionButton: {
    backgroundColor: '#2D3748',
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  buttonIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  buttonContent: {
    flex: 1,
  },
  buttonText: {
    fontSize: 16,
    color: '#FFFFFF',
    lineHeight: 22,
  },
  buttonArrow: {
    fontSize: 20,
    color: '#FFFFFF',
  },
});

export const DonateEconomistsScreen = () => {
  const navigation = useNavigation();

  const handleBack = () => {
    navigation.goBack();
  };

  const handleRoadmap = () => {
    Alert.alert('Roadmap', '१ नेरु २५ भारु बनाउने रोड म्याप - Roadmap to make 1 Nepali Rupee = 25 Indian Rupees');
  };

  const handleSupportEconomists = () => {
    Alert.alert('Support Economists', 'देशको अर्थ व्यवस्था ICU बाट निकाल्न पैसा को डाक्टर ( अर्थ शास्त्री) लाई आर्थिक सहयोग गर्नु होस् - Please provide financial support to the money doctor (economist) to pull the country\'s economy out of ICU');
  };

  const handleFacebookLike = () => {
    Alert.alert('Facebook', 'हाम्रो फेसबुक पेज लाइक गर्नु होस् - Like our Facebook page');
  };

  const handleYouTubeLike = () => {
    Alert.alert('YouTube', 'हाम्रो युटुब च्यानल लाइक गर्नु होस् - Like our YouTube channel');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Donate to Economists</Text>
        <View style={{ width: 60 }} />
      </View>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.descriptionText}>
          Economists are one of the least financially stable intellectual in country. Foreigner are so powerful they can destroy their livelyhood and job if economists want to unite and make Nepal vishwguru by making Nepali one rupees = Indian 25 rupees. Only way they can unite is if 40-50 lakh nepali request them.
          {'\n\n'}
          Let's create history : help kalkiism research and training center a non profit NGO to save 2 crore life in Nepal in next 50 years.
        </Text>

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.actionButton} onPress={handleRoadmap}>
            <Text style={styles.buttonIcon}>$♡↑</Text>
            <View style={styles.buttonContent}>
              <Text style={styles.buttonText}>१ नेरु २५ भारु बनाउने रोड म्याप ।</Text>
            </View>
            <Text style={styles.buttonArrow}>→</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton} onPress={handleSupportEconomists}>
            <Text style={styles.buttonIcon}>👋👤$</Text>
            <View style={styles.buttonContent}>
              <Text style={styles.buttonText}>देशको अर्थ व्यवस्था ICU बाट निकाल्न पैसा को डाक्टर ( अर्थ शास्त्री) लाई आर्थिक सहयोग गर्नु होस् ।</Text>
            </View>
            <Text style={styles.buttonArrow}>→</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton} onPress={handleFacebookLike}>
            <Text style={styles.buttonIcon}>f</Text>
            <View style={styles.buttonContent}>
              <Text style={styles.buttonText}>हाम्रो फेसबुक पेज लाइक गर्नु होस् ।</Text>
            </View>
            <Text style={styles.buttonArrow}>→</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton} onPress={handleYouTubeLike}>
            <Text style={styles.buttonIcon}>▶</Text>
            <View style={styles.buttonContent}>
              <Text style={styles.buttonText}>हाम्रो युटुब च्यानल लाइक गर्नु होस् ।</Text>
            </View>
            <Text style={styles.buttonArrow}>→</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
