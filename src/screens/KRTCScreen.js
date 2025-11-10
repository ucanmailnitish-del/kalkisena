import React, { useState } from 'react';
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
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 24,
    textAlign: 'center',
  },
  descriptionText: {
    fontSize: 16,
    color: '#FFFFFF',
    lineHeight: 24,
    marginBottom: 16,
  },
  showMoreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
  },
  showMoreText: {
    color: '#2563EB',
    fontSize: 16,
    marginRight: 8,
  },
  showMoreArrow: {
    color: '#2563EB',
    fontSize: 16,
  },
  cardContainer: {
    marginBottom: 16,
  },
  joinCard: {
    backgroundColor: '#2563EB',
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  joinIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  joinContent: {
    flex: 1,
  },
  joinTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  joinSubtitle: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.8,
  },
  joinArrow: {
    fontSize: 20,
    color: '#FFFFFF',
  },
  bookCard: {
    backgroundColor: '#4A5568',
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  bookIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  bookContent: {
    flex: 1,
  },
  bookTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  bookSubtitle: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.8,
  },
  bookArrow: {
    fontSize: 20,
    color: '#FFFFFF',
  },
  callToAction: {
    fontSize: 16,
    color: '#FFFFFF',
    lineHeight: 24,
    textAlign: 'center',
    marginBottom: 40,
  },
});

export const KRTCScreen = () => {
  const navigation = useNavigation();
  const [showFullText, setShowFullText] = useState(false);

  const handleBack = () => {
    navigation.goBack();
  };

  const handleJoinKRTC = () => {
    Alert.alert('Join KRTC', 'Membership fee: ₹251\n\nNote: Membership only – No free treatment, no book, no 3 lakh insurance');
  };

  const handleBuyBook = () => {
    Alert.alert('Buy Book', 'Book price: Rs. 1000\n\nNote: Active only when we have 30 lakh members');
  };

  const toggleShowMore = () => {
    setShowFullText(!showFullText);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <View style={{ width: 60 }} />
      </View>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>The Kal Bhairav Movement by KRTC</Text>
        
        <Text style={styles.descriptionText}>
          The Kal Bhairav Movement by KRTC is an initiative designed to see if Nepali family wants free healthcare, education, and legal services without insurance or not (at government and private both)...
        </Text>

        {showFullText && (
          <Text style={styles.descriptionText}>
            This movement aims to provide comprehensive support to Nepali families by offering free healthcare services, quality education, and legal assistance without the need for insurance coverage. The initiative works with both government and private institutions to ensure maximum coverage and accessibility for all citizens.
          </Text>
        )}

        <TouchableOpacity style={styles.showMoreButton} onPress={toggleShowMore}>
          <Text style={styles.showMoreText}>Show More</Text>
          <Text style={styles.showMoreArrow}>{showFullText ? '▲' : '▼'}</Text>
        </TouchableOpacity>

        {/* Join KRTC Card */}
        <View style={styles.cardContainer}>
          <TouchableOpacity style={styles.joinCard} onPress={handleJoinKRTC}>
            <Text style={styles.joinIcon}>📅👤</Text>
            <View style={styles.joinContent}>
              <Text style={styles.joinTitle}>Join KRTC – ₹251</Text>
              <Text style={styles.joinSubtitle}>Membership only – No free treatment, no book, no 3 lakh insurance</Text>
            </View>
            <Text style={styles.joinArrow}>→</Text>
          </TouchableOpacity>
        </View>

        {/* Buy Book Card */}
        <View style={styles.cardContainer}>
          <TouchableOpacity style={styles.bookCard} onPress={handleBuyBook}>
            <Text style={styles.bookIcon}>📖</Text>
            <View style={styles.bookContent}>
              <Text style={styles.bookTitle}>Buy our book for Rs. 1000</Text>
              <Text style={styles.bookSubtitle}>active only when we have 30 lakh members</Text>
            </View>
            <Text style={styles.bookArrow}>→</Text>
          </TouchableOpacity>
        </View>

        {/* Call to Action */}
        <Text style={styles.callToAction}>
          Encourage your neighbors to be member Install a blue flag/clothes on your house, car, or motorcycle or wrist.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};
