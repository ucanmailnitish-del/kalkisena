import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StatusBar, StyleSheet, ScrollView, Modal, Alert } from 'react-native';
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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end',
  },
  sheetContainer: {
    backgroundColor: '#111827',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 32,
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sheetTitle: {
    color: '#F9FAFB',
    fontSize: 18,
    fontWeight: '600',
  },
  sheetClose: {
    padding: 6,
  },
  sheetCloseText: {
    color: '#9CA3AF',
    fontSize: 20,
  },
  methodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
  },
  methodDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#1F2937',
  },
  methodIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  methodIconText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
  },
  methodLabel: {
    flex: 1,
    color: '#E5E7EB',
    fontSize: 15,
    fontWeight: '500',
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#374151',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioOuterActive: {
    borderColor: '#3B82F6',
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#3B82F6',
  },
  bankArrow: {
    color: '#3B82F6',
    fontSize: 18,
    marginLeft: 12,
  },
  bankDetails: {
    marginTop: 4,
    backgroundColor: '#0B1220',
    borderRadius: 12,
    padding: 16,
  },
  bankDetailLine: {
    color: '#CBD5F5',
    fontSize: 13,
    marginBottom: 8,
  },
  payButton: {
    marginTop: 24,
    backgroundColor: '#2563EB',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  payButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  esewaIcon: {
    backgroundColor: '#16A34A',
  },
  khaltiIcon: {
    backgroundColor: '#DC2626',
  },
  bankIcon: {
    backgroundColor: '#1F2937',
  },
});

export const KRTCScreen = () => {
  const navigation = useNavigation();
  const [showFullText, setShowFullText] = useState(false);
  const [showPaymentSheet, setShowPaymentSheet] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState('esewa');
  const [showBankDetails, setShowBankDetails] = useState(false);

  const handleBack = () => {
    navigation.goBack();
  };

  const handleJoinKRTC = () => {
    setSelectedMethod('esewa');
    setShowBankDetails(false);
    setShowPaymentSheet(true);
  };

const handleBuyBook = () => {
    navigation.navigate('BookDetailsScreen');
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

      <Modal
        visible={showPaymentSheet}
        transparent
        animationType="slide"
        onRequestClose={() => setShowPaymentSheet(false)}>
        <View style={styles.modalOverlay}>
          <TouchableOpacity style={{ flex: 1 }} activeOpacity={1} onPress={() => setShowPaymentSheet(false)} />
          <View style={styles.sheetContainer}>
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>Select Payment Method</Text>
              <TouchableOpacity style={styles.sheetClose} onPress={() => setShowPaymentSheet(false)}>
                <Text style={styles.sheetCloseText}>✕</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.methodRow}
              onPress={() => {
                setSelectedMethod('esewa');
                setShowBankDetails(false);
              }}>
              <View style={[styles.methodIconCircle, styles.esewaIcon]}>
                <Text style={styles.methodIconText}>e</Text>
              </View>
              <Text style={styles.methodLabel}>eSewa Mobile Wallet</Text>
              <View style={[styles.radioOuter, selectedMethod === 'esewa' && styles.radioOuterActive]}>
                {selectedMethod === 'esewa' && <View style={styles.radioInner} />}
              </View>
            </TouchableOpacity>
            <View style={styles.methodDivider} />

            <TouchableOpacity
              style={styles.methodRow}
              onPress={() => {
                setSelectedMethod('khalti');
                setShowBankDetails(false);
              }}>
              <View style={[styles.methodIconCircle, styles.khaltiIcon]}>
                <Text style={styles.methodIconText}>✈</Text>
              </View>
              <Text style={styles.methodLabel}>Khalti Mobile Wallet</Text>
              <View style={[styles.radioOuter, selectedMethod === 'khalti' && styles.radioOuterActive]}>
                {selectedMethod === 'khalti' && <View style={styles.radioInner} />}
              </View>
            </TouchableOpacity>
            <View style={styles.methodDivider} />

            <TouchableOpacity
              style={styles.methodRow}
              onPress={() => {
                setSelectedMethod('bank');
                setShowBankDetails(prev => !prev);
              }}>
              <View style={[styles.methodIconCircle, styles.bankIcon]}>
                <Text style={styles.methodIconText}>🏦</Text>
              </View>
              <Text style={styles.methodLabel}>Bank Detail For Foreign Donation</Text>
              <Text style={styles.bankArrow}>{showBankDetails && selectedMethod === 'bank' ? '▲' : '▼'}</Text>
            </TouchableOpacity>
            {showBankDetails && selectedMethod === 'bank' && (
              <View style={styles.bankDetails}>
                <Text style={styles.bankDetailLine}>Bank: Nepal Investment Mega Bank</Text>
                <Text style={styles.bankDetailLine}>Account Name: Kalki Sena Drive</Text>
                <Text style={styles.bankDetailLine}>Account No: 12345678901234</Text>
                <Text style={styles.bankDetailLine}>SWIFT: NIMENPKA</Text>
              </View>
            )}

            <TouchableOpacity
              style={styles.payButton}
              onPress={() => {
                Alert.alert('Payment', `Pay with ${selectedMethod === 'esewa' ? 'eSewa' : selectedMethod === 'khalti' ? 'Khalti' : 'Bank Transfer'} coming soon.`);
                setShowPaymentSheet(false);
              }}>
              <Text style={styles.payButtonText}>Pay Now</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};
