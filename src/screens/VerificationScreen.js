import React, { useState } from 'react';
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
    marginBottom: 40,
  },
  optionContainer: {
    marginBottom: 32,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioButtonSelected: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  radioButtonUnselected: {
    borderColor: '#FFFFFF',
  },
  radioText: {
    fontSize: 16,
    color: '#FFFFFF',
  },
  inputContainer: {
    marginBottom: 32,
  },
  textInput: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#FFFFFF',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#FFFFFF',
  },
  sendButton: {
    backgroundColor: '#2563EB',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
  },
  sendButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export const VerificationScreen = () => {
  const navigation = useNavigation();
  const [selectedOption, setSelectedOption] = useState('email');
  const [inputValue, setInputValue] = useState('dingdong@gmail.com');

  const handleBack = () => {
    navigation.goBack();
  };

  const handleOptionSelect = (option) => {
    setSelectedOption(option);
    if (option === 'phone') {
      setInputValue('+977 9800000000');
    } else {
      setInputValue('dingdong@gmail.com');
    }
  };

  const handleSendOTP = () => {
    if (!inputValue.trim()) {
      Alert.alert('Error', 'Please enter your email or phone number');
      return;
    }
    
    // Navigate to OTP screen
    navigation.navigate('OTPScreen', { 
      method: selectedOption,
      value: inputValue 
    });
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
        <Text style={styles.title}>Verification email or phone number</Text>
        
        {/* Selection Options */}
        <View style={styles.optionContainer}>
          <TouchableOpacity 
            style={styles.optionRow}
            onPress={() => handleOptionSelect('phone')}>
            <View style={[
              styles.radioButton,
              selectedOption === 'phone' ? styles.radioButtonSelected : styles.radioButtonUnselected
            ]}>
              {selectedOption === 'phone' && (
                <View style={{
                  width: 8,
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: '#FFFFFF',
                }} />
              )}
            </View>
            <Text style={styles.radioText}>Phone Number</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.optionRow}
            onPress={() => handleOptionSelect('email')}>
            <View style={[
              styles.radioButton,
              selectedOption === 'email' ? styles.radioButtonSelected : styles.radioButtonUnselected
            ]}>
              {selectedOption === 'email' && (
                <View style={{
                  width: 8,
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: '#FFFFFF',
                }} />
              )}
            </View>
            <Text style={styles.radioText}>Email</Text>
          </TouchableOpacity>
        </View>

        {/* Input Field */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            value={inputValue}
            onChangeText={setInputValue}
            placeholder={selectedOption === 'phone' ? 'Enter phone number' : 'Enter email address'}
            placeholderTextColor="#9CA3AF"
            keyboardType={selectedOption === 'phone' ? 'phone-pad' : 'email-address'}
            autoCapitalize="none"
          />
        </View>

        {/* Send OTP Button */}
        <TouchableOpacity style={styles.sendButton} onPress={handleSendOTP}>
          <Text style={styles.sendButtonText}>Send OTP</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};
