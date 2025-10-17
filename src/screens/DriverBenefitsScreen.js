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
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  benefitItem: {
    marginBottom: 16,
  },
  benefitText: {
    fontSize: 16,
    color: '#FFFFFF',
    lineHeight: 24,
    marginBottom: 8,
  },
  bulletPoint: {
    fontSize: 16,
    color: '#FFFFFF',
    lineHeight: 24,
    marginLeft: 16,
    marginBottom: 4,
  },
  preRegisterButton: {
    backgroundColor: '#2563EB',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
    marginTop: 32,
    marginBottom: 40,
  },
  preRegisterButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export const DriverBenefitsScreen = () => {
  const navigation = useNavigation();

  const handleBack = () => {
    navigation.goBack();
  };

  const handlePreRegister = () => {
    Alert.alert('Pre-Register', 'Thank you for your interest! Pre-registration will be available soon.');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Sign up to drive with kalki sena ride</Text>
        <View style={{ width: 60 }} />
      </View>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Driver Benefits:</Text>
        
        <View style={styles.benefitItem}>
          <Text style={styles.benefitText}>
            १. १००% भाडा आफ्नो: ड्राइभरहरूले पिकअपदेखि ड्रपसम्मको सम्पूर्ण पैसा आफैं राख्नेछन् ।
          </Text>
        </View>

        <View style={styles.benefitItem}>
          <Text style={styles.benefitText}>
            २. निःशुल्क क्लिनिक उपचारः अधिकतम ५०० डलरसम्मको सुविधा (१००० होइन)
          </Text>
        </View>

        <View style={styles.benefitItem}>
          <Text style={styles.benefitText}>
            ३. प्रमोशनको जिम्मेवारीः ड्राइभरहरूले आफ्नै खर्चमा प्रचार–प्रसार गर्नुपर्नेछ ।
          </Text>
        </View>

        <View style={styles.benefitItem}>
          <Text style={styles.benefitText}>
            ४. भविष्यका सुविधाः
          </Text>
          <Text style={styles.bulletPoint}>
            • २ वर्षपछि निःशुल्क अस्पताल उपचार (यदि अरू कुनै प्रतिस्पर्धी कम्पनी बाँकी रहेन भने)
          </Text>
          <Text style={styles.bulletPoint}>
            • ५ वर्षपछि बच्चाहरूलाई निःशुल्क स्कुल र अस्पताल सुविधा (यदि केवल कल्कि सेना राइड मात्र बाँकी रहेमा)
          </Text>
        </View>

        <View style={styles.benefitItem}>
          <Text style={styles.benefitText}>
            ५. सुरक्षा धितोः
          </Text>
          <Text style={styles.bulletPoint}>
            • बाइक चालकका लागि १०,००० रुपैयाँभन्दा कम ।
          </Text>
          <Text style={styles.bulletPoint}>
            • ट्याक्सी चालकका लागि २०,००० रुपैयाँभन्दा कम ।
          </Text>
        </View>

        <Text style={styles.sectionTitle}>नयाँ प्रयास :</Text>
        
        <View style={styles.benefitItem}>
          <Text style={styles.benefitText}>
            १. हाम्रो एप मा सरकार को नियम अनुसार प्रत्येक किलो मीटर मा कति चार्ज हुनु पर्छ त्यो देखाउन तपाईं को ट्याक्सी जस्तै मीटर राखिने छ त्यो एप को नाम हुन्छ कानून मीटर . हामी कानून मीटर को व्यवस्था ल्याएर सबै ड्राइभर लाई एक गर्ने छौ ड्राइभर एक हुने न हुने त्यो तपाईं को इच्छा ।
          </Text>
        </View>

        <View style={styles.benefitItem}>
          <Text style={styles.benefitText}>
            २. डाक्टर हरुको जीवन स्तर उकास्ने र ५० लाख भन्दा बढी नेपाली लाई मर्न बाट बचाउन हाम्रो क्लिनिक को मेम्बर लाई अहिले को पठाउ कै रेट लाग्ने छ जो मेम्बर छैन् उसलाई ट्याक्सी कानून मीटर को रेट लाग्ने छ ।
          </Text>
        </View>

        <View style={styles.benefitItem}>
          <Text style={styles.benefitText}>
            ३. नयाँ प्रयासको तेस्रो बिन्दु यहाँ हुनुपर्छ तर पाठ अपठनीय छ ।
          </Text>
        </View>

        {/* Pre-Register Button */}
        <TouchableOpacity style={styles.preRegisterButton} onPress={() => navigation.navigate('DriverPreRegistration')}>
          <Text style={styles.preRegisterButtonText}>Pre-Register</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};
