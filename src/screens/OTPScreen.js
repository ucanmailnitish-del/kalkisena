import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  StyleSheet,
  TextInput,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';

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
  backText: {
    fontSize: 16,
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#9CA3AF',
    textAlign: 'center',
    marginBottom: 40,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 32,
  },
  otpInput: {
    width: 50,
    height: 50,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
    marginHorizontal: 4,
  },
  verifyButton: {
    backgroundColor: '#2563EB',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 24,
  },
  verifyButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  resendContainer: {
    alignItems: 'center',
  },
  resendText: {
    color: '#FFFFFF',
    fontSize: 16,
  },
  resendLink: {
    color: '#2563EB',
    fontSize: 16,
    fontWeight: 'bold',
  },
  keypad: {
    backgroundColor: '#2D3748',
    paddingVertical: 20,
    paddingHorizontal: 16,
  },
  keypadRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  keypadButton: {
    width: 70,
    height: 50,
    backgroundColor: '#4A5568',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 4,
  },
  keypadButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  keypadButtonSubtext: {
    color: '#FFFFFF',
    fontSize: 10,
  },
  keypadZeroButton: {
    width: 150,
    height: 50,
    backgroundColor: '#4A5568',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export const OTPScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { method, value } = route.params || { method: 'email', value: 'dingdong@gmail.com' };
  
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [currentIndex, setCurrentIndex] = useState(0);
  const inputRefs = useRef([]);

  const handleBack = () => {
    navigation.goBack();
  };

  const handleOtpChange = (text, index) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    // Auto-focus next input
    if (text && index < 5) {
      inputRefs.current[index + 1]?.focus();
      setCurrentIndex(index + 1);
    }
  };

  const handleKeypadPress = (number) => {
    if (currentIndex < 6) {
      const newOtp = [...otp];
      newOtp[currentIndex] = number;
      setOtp(newOtp);
      
      if (currentIndex < 5) {
        inputRefs.current[currentIndex + 1]?.focus();
        setCurrentIndex(currentIndex + 1);
      }
    }
  };

  const handleVerify = () => {
    const otpString = otp.join('');
    if (otpString === '1234') {
      Alert.alert('Success', 'OTP verified successfully!');
      navigation.navigate('SetPasswordScreen');
    } else {
      Alert.alert('Error', 'Invalid OTP. Please try again.');
    }
  };

  const handleResend = () => {
    Alert.alert('Success', 'OTP sent again!');
  };

  const renderKeypad = () => {
    const keypadData = [
      ['1', '2', '3'],
      ['4', '5', '6'],
      ['7', '8', '9'],
      ['0']
    ];

    return (
      <View style={styles.keypad}>
        {keypadData.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.keypadRow}>
            {row.map((number, colIndex) => (
              <TouchableOpacity
                key={number}
                style={number === '0' ? styles.keypadZeroButton : styles.keypadButton}
                onPress={() => handleKeypadPress(number)}>
                <Text style={styles.keypadButtonText}>{number}</Text>
                {number === '2' && <Text style={styles.keypadButtonSubtext}>ABC</Text>}
                {number === '3' && <Text style={styles.keypadButtonSubtext}>DEF</Text>}
                {number === '4' && <Text style={styles.keypadButtonSubtext}>GHI</Text>}
                {number === '5' && <Text style={styles.keypadButtonSubtext}>JKL</Text>}
                {number === '6' && <Text style={styles.keypadButtonSubtext}>MNO</Text>}
                {number === '7' && <Text style={styles.keypadButtonSubtext}>PQRS</Text>}
                {number === '8' && <Text style={styles.keypadButtonSubtext}>TUV</Text>}
                {number === '9' && <Text style={styles.keypadButtonSubtext}>WXYZ</Text>}
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backArrow}>←</Text>
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
        <View style={{ width: 60 }} />
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title}>Phone verification</Text>
        <Text style={styles.subtitle}>Enter your OTP code</Text>
        
        {/* OTP Input Fields */}
        <View style={styles.otpContainer}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => (inputRefs.current[index] = ref)}
              style={styles.otpInput}
              value={digit}
              onChangeText={(text) => handleOtpChange(text, index)}
              keyboardType="numeric"
              maxLength={1}
              selectTextOnFocus
            />
          ))}
        </View>

        {/* Verify Button */}
        <TouchableOpacity style={styles.verifyButton} onPress={handleVerify}>
          <Text style={styles.verifyButtonText}>Verify</Text>
        </TouchableOpacity>

        {/* Resend Link */}
        <View style={styles.resendContainer}>
          <Text style={styles.resendText}>
            Didn't receive code?{' '}
            <TouchableOpacity onPress={handleResend}>
              <Text style={styles.resendLink}>Resend again</Text>
            </TouchableOpacity>
          </Text>
        </View>
      </View>

      {/* Keypad */}
      {renderKeypad()}
    </SafeAreaView>
  );
};
