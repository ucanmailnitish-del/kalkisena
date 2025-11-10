import React, { useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  StatusBar,
  TouchableOpacity,
  TextInput,
  Image,
  StyleSheet,
  Platform,
  Alert,
  ActivityIndicator,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { launchImageLibrary, launchCamera } from 'react-native-image-picker';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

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
    backgroundColor: '#000000',
  },
  header: {
    backgroundColor: '#1a237e',
    paddingTop: 8,
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  titleSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    padding: 8,
    marginRight: 16,
  },
  backArrow: {
    fontSize: 24,
    color: '#FFFFFF',
    fontFamily: getFont('Poppins-Bold'),
  },
  titleContainer: {
    flex: 1,
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    color: '#FFFFFF',
    marginBottom: 4,
    fontFamily: getFont('Poppins-Bold'),
  },
  stepText: {
    fontSize: 14,
    color: '#87CEEB',
    fontFamily: getFont('Poppins-Medium'),
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 32,
  },
  instructionText: {
    fontSize: 18,
    color: '#FFFFFF',
    marginBottom: 24,
    fontFamily: getFont('Poppins-Bold'),
  },
  uploadArea: {
    borderWidth: 2,
    borderColor: '#FFFFFF',
    borderStyle: 'dashed',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    minHeight: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },
  uploadAreaDouble: {
    borderWidth: 2,
    borderColor: '#FFFFFF',
    borderStyle: 'dashed',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    minHeight: 180,
    justifyContent: 'center',
    alignItems: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: '#FFFFFF',
    borderStyle: 'dashed',
    marginVertical: 16,
    opacity: 0.3,
  },
  uploadButton: {
    borderWidth: 1,
    borderColor: '#FFFFFF',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
  },
  uploadButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    marginLeft: 8,
    fontFamily: getFont('Poppins-Medium'),
  },
  uploadIcon: {
    fontSize: 20,
    color: '#FFFFFF',
  },
  imagePreview: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 12,
  },
  imagePreviewDouble: {
    width: '100%',
    height: 180,
    borderRadius: 8,
    marginBottom: 12,
  },
  helperText: {
    fontSize: 14,
    color: '#FFFFFF',
    textAlign: 'center',
    marginTop: 16,
    opacity: 0.8,
    lineHeight: 20,
    fontFamily: getFont('Poppins-Regular'),
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
    gap: 12,
  },
  reUploadButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#87CEEB',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  reUploadButtonText: {
    color: '#87CEEB',
    fontSize: 16,
    fontFamily: getFont('Poppins-Medium'),
  },
  submitButton: {
    flex: 1,
    backgroundColor: '#2563EB',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: getFont('Poppins-Bold'),
  },
  continueButton: {
    backgroundColor: '#2563EB',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 24,
  },
  continueButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontFamily: getFont('Poppins-Bold'),
  },
  skipLink: {
    color: '#87CEEB',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 12,
    fontFamily: getFont('Poppins-Medium'),
  },
  // Step 1 styles
  profileSection: {
    alignItems: 'center',
    paddingVertical: 24,
    marginBottom: 24,
  },
  profileImageContainer: {
    position: 'relative',
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  cameraButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#000000',
    borderRadius: 15,
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  cameraIcon: {
    fontSize: 16,
    color: '#FFFFFF',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    color: '#FFFFFF',
    marginBottom: 16,
    fontFamily: getFont('Poppins-Bold'),
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    color: '#FFFFFF',
    marginBottom: 8,
    fontFamily: getFont('Poppins-Medium'),
  },
  textInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    color: '#000000',
    borderWidth: 1,
    borderColor: '#E5E5EA',
    fontFamily: getFont('Poppins-Regular'),
  },
  dateInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E5EA',
  },
  dateInput: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    color: '#000000',
    fontFamily: getFont('Poppins-Regular'),
  },
  calendarButton: {
    padding: 12,
  },
  calendarIcon: {
    fontSize: 20,
  },
  genderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  genderOption: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    marginRight: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioSelected: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#2563EB',
  },
  genderText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontFamily: getFont('Poppins-Regular'),
  },
  phoneContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  countryCodeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#E5E5EA',
  },
  flagIcon: {
    fontSize: 16,
    marginRight: 4,
  },
  countryCode: {
    fontSize: 16,
    color: '#000000',
    marginRight: 4,
    fontFamily: getFont('Poppins-Regular'),
  },
  phoneInput: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    color: '#000000',
    borderWidth: 1,
    borderColor: '#E5E5EA',
    fontFamily: getFont('Poppins-Regular'),
  },
  dropdownContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#E5E5EA',
  },
  dropdownText: {
    fontSize: 16,
    color: '#8E8E93',
    fontFamily: getFont('Poppins-Regular'),
  },
  dropdownArrow: {
    fontSize: 12,
    color: '#8E8E93',
  },
  bottomSpacing: {
    height: 40,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
    maxHeight: '50%',
  },
  modalTitle: {
    fontSize: 18,
    color: '#000000',
    marginBottom: 20,
    fontFamily: getFont('Poppins-Bold'),
    textAlign: 'center',
  },
  modalOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 8,
    backgroundColor: '#F5F5F5',
  },
  modalOptionSelected: {
    backgroundColor: '#E3F2FD',
  },
  modalOptionText: {
    fontSize: 16,
    color: '#000000',
    fontFamily: getFont('Poppins-Regular'),
  },
  modalOptionTextSelected: {
    color: '#2563EB',
    fontFamily: getFont('Poppins-Medium'),
  },
  checkmark: {
    fontSize: 20,
    color: '#2563EB',
    fontFamily: getFont('Poppins-Bold'),
  },
  modalCancelButton: {
    marginTop: 20,
    paddingVertical: 16,
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: '#F5F5F5',
  },
  modalCancelText: {
    fontSize: 16,
    color: '#000000',
    fontFamily: getFont('Poppins-Medium'),
  },
});

export const DriverPreRegistration = () => {
  const navigation = useNavigation();
  const { isAuthenticated, logout, user } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showVehicleTypeModal, setShowVehicleTypeModal] = useState(false);
  const [hasShownAuthAlert, setHasShownAuthAlert] = useState(false);
  const redirectToLogin = React.useCallback(() => {
    const parentNavigator = navigation.getParent();
    if (parentNavigator) {
      parentNavigator.navigate('Login');
    } else {
      navigation.navigate('HomePage');
    }
  }, [navigation]);
  
  const vehicleTypes = ['car', 'bike', 'scooter', 'taxi'];

  // Guard against unauthenticated access
  React.useEffect(() => {
    if (!isAuthenticated && !hasShownAuthAlert) {
      setHasShownAuthAlert(true);
      Alert.alert(
        'Login Required',
        'Please login or create an account before completing the driver pre-registration.',
        [
          {
            text: 'Go to Login',
            onPress: redirectToLogin,
          },
          {
            text: 'Cancel',
            style: 'cancel',
            onPress: () => navigation.goBack(),
          },
        ],
      );
    }
  }, [hasShownAuthAlert, isAuthenticated, navigation]);

  // Log authentication state on mount for debugging (but don't block access)
  React.useEffect(() => {
    const logAuthState = async () => {
      const token = await api.getToken();
      console.log('=== DriverPreRegistration Screen Opened ===');
      console.log('isAuthenticated:', isAuthenticated);
      console.log(
        'user:',
        user
          ? {
              id: user.id ?? user.user_id ?? user.userId ?? user?.profile?.id ?? user?.data?.id ?? null,
              email: user.email,
              name: user.name,
            }
          : 'null',
      );
      console.log('token exists:', !!token);
      console.log('token preview:', token ? token.substring(0, 20) + '...' : 'null');
      
      // Just log warnings, don't block access
      // User is in MainStack, so they're authenticated, allow them to use the form
      if (isAuthenticated && !token) {
        console.warn('⚠️ WARNING: User is authenticated but token not found in storage.');
        console.warn('This might cause issues during submission. Token will be checked again before submission.');
      }
    };
    logAuthState();
  }, [isAuthenticated, user]);
  
  // Step 1: Personal Information
  const [formData, setFormData] = useState({
    profileImage: null,
    fullName: '',
    dateOfBirth: '',
    gender: 'male', // Default to male (lowercase)
    countryCode: '+977',
    phoneNumber: '',
    email: '',
    vehicleType: '',
    vehicleMake: '',
    vehicleModel: '',
    yearOfManufacture: '',
  });

  // Step 2: Driving License
  const [licenseImages, setLicenseImages] = useState({
    front: null,
    back: null,
  });

  // Step 3: Vehicle Registration
  const [registrationImage, setRegistrationImage] = useState(null);

  // Step 4: Vehicle Insurance
  const [insuranceImage, setInsuranceImage] = useState(null);
  const [insuranceSkipped, setInsuranceSkipped] = useState(false);

  // Step 5: Identity Card
  const [identityImages, setIdentityImages] = useState({
    front: null,
    back: null,
  });

  // Step 6: Vehicle Photos
  const [vehicleImages, setVehicleImages] = useState({
    front: null,
    back: null,
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleGenderSelect = (gender) => {
    setFormData(prev => ({
      ...prev,
      gender: gender.toLowerCase(),
    }));
  };

  const handleVehicleTypeSelect = (type) => {
    setFormData(prev => ({
      ...prev,
      vehicleType: type,
    }));
    setShowVehicleTypeModal(false);
  };

  const handleImagePicker = (type, side = null) => {
    const options = {
      mediaType: 'photo',
      quality: 0.8,
      includeBase64: false,
    };

    Alert.alert(
      'Select Image',
      'Choose an option',
      [
        { text: 'Camera', onPress: () => launchCamera(options, handleImageResponse(type, side)) },
        { text: 'Gallery', onPress: () => launchImageLibrary(options, handleImageResponse(type, side)) },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const handleImageResponse = (type, side) => (response) => {
    if (response.didCancel || response.errorCode) {
      return;
    }

    if (response.assets && response.assets[0]) {
      const imageUri = response.assets[0].uri;

      switch (type) {
        case 'profile':
          setFormData(prev => ({ ...prev, profileImage: imageUri }));
          break;
        case 'license':
          if (side === 'front') {
            setLicenseImages(prev => ({ ...prev, front: imageUri }));
          } else {
            setLicenseImages(prev => ({ ...prev, back: imageUri }));
          }
          break;
        case 'registration':
          setRegistrationImage(imageUri);
          break;
        case 'insurance':
          setInsuranceImage(imageUri);
          setInsuranceSkipped(false);
          break;
        case 'identity':
          if (side === 'front') {
            setIdentityImages(prev => ({ ...prev, front: imageUri }));
          } else {
            setIdentityImages(prev => ({ ...prev, back: imageUri }));
          }
          break;
        case 'vehicle':
          if (side === 'front') {
            setVehicleImages(prev => ({ ...prev, front: imageUri }));
          } else {
            setVehicleImages(prev => ({ ...prev, back: imageUri }));
          }
          break;
      }
    }
  };

  const handleNext = () => {
    if (currentStep < 6) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
      navigation.goBack();
    }
  };

  const handleSkipInsurance = () => {
    setInsuranceSkipped(true);
    setInsuranceImage(null);
    handleNext();
  };

  const handleSubmit = async () => {
    if (!isAuthenticated) {
      Alert.alert(
        'Login Required',
        'You need to login before submitting your driver pre-registration.',
        [
          {
            text: 'Go to Login',
            onPress: redirectToLogin,
          },
          { text: 'Cancel', style: 'cancel' },
        ],
      );
      return;
    }

    const userId =
      user?.id ??
      user?.user_id ??
      user?.userId ??
      user?.data?.id ??
      user?.profile?.id;

    if (!userId) {
      Alert.alert(
        'Account Error',
        'Unable to determine your user account. Please logout and login again before submitting.',
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ],
      );
      return;
    }

    // Validate all required fields
    if (!formData.fullName || !formData.email || !formData.phoneNumber || 
        !formData.vehicleType || !formData.vehicleMake || !formData.vehicleModel || 
        !formData.yearOfManufacture) {
      Alert.alert('Error', 'Please fill in all required fields in Step 1');
      setCurrentStep(1);
      return;
    }

    if (!licenseImages.front || !licenseImages.back) {
      Alert.alert('Error', 'Please upload both front and back of your driving license');
      setCurrentStep(2);
      return;
    }

    if (!registrationImage) {
      Alert.alert('Error', 'Please upload your vehicle registration certificate');
      setCurrentStep(3);
      return;
    }

    if (!identityImages.front || !identityImages.back) {
      Alert.alert('Error', 'Please upload both front and back of your identity card');
      setCurrentStep(5);
      return;
    }

    if (!vehicleImages.front || !vehicleImages.back) {
      Alert.alert('Error', 'Please upload both front and back photos of your vehicle');
      setCurrentStep(6);
      return;
    }

    // Check authentication state and token before submission
    console.log('=== Pre-submission Authentication Check ===');
    console.log('isAuthenticated state:', isAuthenticated);
    const derivedUserId =
      user?.id ??
      user?.user_id ??
      user?.userId ??
      user?.profile?.id ??
      user?.data?.id ??
      null;

    console.log(
      'user:',
      user
        ? {
            id: derivedUserId,
            email: user.email,
            name: user.name,
          }
        : 'null',
    );
    
    // Get token - try multiple times if needed
    let authToken = await api.getToken();
    console.log('Token exists in storage:', !!authToken);
    console.log('Token value:', authToken ? authToken.substring(0, 30) + '...' : 'null');
    
    // If token not found, try a few more times with delays
    if (!authToken) {
      console.warn('Token not found on first attempt, retrying...');
      
      // Try up to 5 times with increasing delays (more thorough)
      for (let attempt = 1; attempt <= 5; attempt++) {
        await new Promise(resolve => setTimeout(resolve, 300 * attempt));
        authToken = await api.getToken();
        if (authToken) {
          console.log(`✓ Token retrieved on attempt ${attempt + 1}`);
          break;
        } else {
          console.log(`  Attempt ${attempt + 1} failed - token still not found`);
        }
      }
      
      // If still not found and user is authenticated, try to refresh from AsyncStorage
      if (!authToken && isAuthenticated) {
        console.warn('Token missing but user is authenticated - attempting recovery...');
        try {
          // Import AsyncStorage directly to do a deeper check
          const AsyncStorage = require('@react-native-async-storage/async-storage').default;
          const allKeys = await AsyncStorage.getAllKeys();
          console.log('All AsyncStorage keys:', allKeys);
          
          // Check if userData exists and might contain token info
          const userDataStr = await AsyncStorage.getItem('userData');
          if (userDataStr) {
            try {
              const userData = JSON.parse(userDataStr);
              console.log('User data in storage:', { id: userData.id, email: userData.email });
            } catch (e) {
              console.error('Error parsing userData:', e);
            }
          }
        } catch (recoveryError) {
          console.error('Error during recovery attempt:', recoveryError);
        }
      }
      
      if (!authToken) {
        console.error('❌ Token still not found after all retries and recovery attempts');
        console.error('Current auth state:', { 
          isAuthenticated, 
          user: user ? { id: user.id, email: user.email } : null 
        });
        
        // If user is authenticated but token missing, warn but allow to proceed
        // The API will handle authentication errors properly
        if (isAuthenticated) {
          console.warn('⚠️ Token missing but user is authenticated - will proceed with submission');
          console.warn('The API will validate authentication and return error if needed');
          // Show informational alert but don't block submission
          // We'll proceed anyway since user is authenticated
          Alert.alert(
            'Session Token Issue',
            'Your session token could not be found, but you appear to be logged in.\n\nWe will attempt to submit your registration. If authentication fails, you may need to logout and login again.',
            [
              {
                text: 'OK',
                onPress: () => {
                  console.log('User acknowledged token warning - proceeding with submission');
                }
              }
            ]
          );
          // Continue with submission - don't return
          // The API will handle authentication properly
        } else {
          Alert.alert(
            'Authentication Required',
            'You need to be logged in to register as a driver. Please login first.',
            [
              { text: 'Cancel', style: 'cancel' },
              { 
                text: 'Go Back', 
                onPress: () => {
                  navigation.goBack();
                }
              }
            ]
          );
          return;
        }
      }
    }
    
    // Final check - if token is still missing and user is authenticated, 
    // we'll proceed anyway and let the API handle authentication
    if (!authToken) {
      if (isAuthenticated) {
        console.warn('⚠️ Proceeding with submission without token - user is authenticated');
        console.warn('API will handle authentication - if it fails, user will see an error');
      } else {
        console.error('CRITICAL: Token is still null and user is not authenticated');
        // Already showed alert above, just return
        return;
      }
    } else {
      console.log('✓ Token verified, proceeding with submission');
      console.log('Token length:', authToken.length);
      console.log('Token preview:', authToken.substring(0, 50) + '...');
    }

    setIsSubmitting(true);

    try {
      // Create FormData
      const formDataToSend = new FormData();

      const normalizedGender = (formData.gender || '').toLowerCase();
      const apiGender =
        normalizedGender === 'male'
          ? 'Male'
          : normalizedGender === 'female'
          ? 'Female'
          : normalizedGender === 'other'
          ? 'Other'
          : formData.gender;

      // Add text fields
      formDataToSend.append('full_name', formData.fullName);
      formDataToSend.append('date_of_birth', formData.dateOfBirth);
      formDataToSend.append('gender', apiGender);
      formDataToSend.append('phone_number', formData.phoneNumber);
      formDataToSend.append('email', formData.email);
      formDataToSend.append('vehicle_type', formData.vehicleType);
      formDataToSend.append('make', formData.vehicleMake);
      formDataToSend.append('model', formData.vehicleModel);
      formDataToSend.append('year_of_manufacture', formData.yearOfManufacture);
      formDataToSend.append('user_id', String(userId));

      // Helper function to append image files
      const appendImageFile = (uri, fieldName) => {
        if (uri) {
          // Get file extension from URI
          const uriParts = uri.split('.');
          const fileExtension = uriParts[uriParts.length - 1].toLowerCase();
          
          // Determine MIME type
          let mimeType = 'image/jpeg';
          if (fileExtension === 'png') {
            mimeType = 'image/png';
          } else if (fileExtension === 'jpg' || fileExtension === 'jpeg') {
            mimeType = 'image/jpeg';
          }
          
          const fileName = `${fieldName}_${Date.now()}.${fileExtension}`;
          
          // For React Native, FormData expects this structure
          formDataToSend.append(fieldName, {
            uri: uri,
            type: mimeType,
            name: fileName,
          });
        }
      };

      // Add image files
      appendImageFile(licenseImages.front, 'driving_license_front');
      appendImageFile(licenseImages.back, 'driving_license_back');
      appendImageFile(registrationImage, 'vehicle_registration_front');
      
      // Insurance is optional
      if (insuranceImage && !insuranceSkipped) {
        appendImageFile(insuranceImage, 'insurance_certificate');
      }
      
      appendImageFile(identityImages.front, 'citizenship_front');
      appendImageFile(identityImages.back, 'citizenship_back');
      appendImageFile(vehicleImages.front, 'number_plate_front');
      appendImageFile(vehicleImages.back, 'number_plate_back');

      // Verify token is still available before API call - try one more time
      if (!authToken) {
        authToken = await api.getToken();
      }
      
      console.log('Token before API call:', authToken ? authToken.substring(0, 20) + '...' : 'null');
      console.log('User authenticated state:', isAuthenticated);
      
      // If token is missing but user is authenticated, proceed anyway
      // The API will return proper error if authentication truly fails
      if (!authToken && !isAuthenticated) {
        setIsSubmitting(false);
        Alert.alert(
          'Authentication Required',
          'You need to be logged in to register as a driver. Please login first.',
          [{ text: 'OK', onPress: () => navigation.goBack() }]
        );
        return;
      }
      
      // If token is missing but user is authenticated, log warning and proceed
      if (!authToken && isAuthenticated) {
        console.warn('⚠️ Proceeding with API call without token - user is authenticated');
        console.warn('The API will validate authentication and return appropriate error if needed');
      }

      // Call API - it will handle authentication errors properly
      const response = await api.driverRegistration(formDataToSend);

      setIsSubmitting(false);

      if (response.success) {
        setCurrentStep(7); // Success screen
      } else {
        // Handle authentication errors
        if (response.status === 401 || response.status === 403) {
          console.error('Authentication error details:', {
            status: response.status,
            error: response.error,
            data: response.data,
            tokenExists: !!authToken,
            tokenPreview: authToken ? authToken.substring(0, 20) + '...' : 'null',
            isAuthenticated: isAuthenticated
          });
          
          // Check if error message indicates session expiration
          const errorText = response.error || (response.data?.message || response.data?.error || '');
          const isSessionExpired = errorText.toLowerCase().includes('session') ||
                                   errorText.toLowerCase().includes('expired') ||
                                   errorText.toLowerCase().includes('login again') ||
                                   errorText.toLowerCase().includes('unauthorized');
          
          Alert.alert(
            isSessionExpired ? 'Session Expired' : 'Authentication Failed',
            response.error || 'Your session has expired. Please logout and login again to refresh your session.',
            [
              { 
                text: 'Retry', 
                onPress: () => {
                  // Don't logout, just let user try again
                  setIsSubmitting(false);
                }
              },
              { 
                text: 'Logout & Login', 
                onPress: async () => {
                  // Clear invalid token and logout
                  try {
                    await logout();
                    // Navigation will be handled by AppNavigator when isAuthenticated becomes false
                  } catch (error) {
                    console.error('Error during logout:', error);
                    navigation.navigate('HomePage'); // Fallback navigation
                  }
                }
              },
              { 
                text: 'Go Back', 
                style: 'cancel',
                onPress: () => {
                  navigation.goBack();
                }
              }
            ]
          );
        } else {
          Alert.alert(
            'Registration Failed',
            response.error || 'Something went wrong. Please try again.',
            [{ text: 'OK' }]
          );
        }
      }
    } catch (error) {
      setIsSubmitting(false);
      console.error('Registration error:', error);
      Alert.alert(
        'Error',
        'Failed to submit registration. Please check your connection and try again.',
        [{ text: 'OK' }]
      );
    }
  };

  const handleContinue = () => {
    // Validate current step before proceeding
    if (currentStep === 1) {
      // Validate Step 1 fields
      if (!formData.fullName || !formData.email || !formData.phoneNumber) {
        Alert.alert('Error', 'Please fill in all required fields');
        return;
      }
    } else if (currentStep === 2) {
      // Validate Step 2 - License images
      if (!licenseImages.front || !licenseImages.back) {
        Alert.alert('Error', 'Please upload both front and back of your driving license');
        return;
      }
    } else if (currentStep === 3) {
      // Validate Step 3 - Registration
      if (!registrationImage) {
        Alert.alert('Error', 'Please upload your vehicle registration certificate');
        return;
      }
    } else if (currentStep === 5) {
      // Validate Step 5 - Identity card
      if (!identityImages.front || !identityImages.back) {
        Alert.alert('Error', 'Please upload both front and back of your identity card');
        return;
      }
    } else if (currentStep === 6) {
      // Validate Step 6 - Vehicle photos
      if (!vehicleImages.front || !vehicleImages.back) {
        Alert.alert('Error', 'Please upload both front and back photos of your vehicle');
        return;
      }
    }

    handleNext();
  };

  // Render Step 1: Personal Information
  const renderStep1 = () => (
    <View style={styles.content}>
        {/* Profile Picture Section */}
        <View style={styles.profileSection}>
          <View style={styles.profileImageContainer}>
            <Image
            source={
              formData.profileImage
                ? { uri: formData.profileImage }
                : { uri: 'https://via.placeholder.com/120x120/4CAF50/FFFFFF?text=👤' }
            }
              style={styles.profileImage}
            />
          <TouchableOpacity
            style={styles.cameraButton}
            onPress={() => handleImagePicker('profile')}>
              <Text style={styles.cameraIcon}>📷</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Personal Information Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Personal Information</Text>
          
          {/* Full Name */}
          <View style={styles.inputContainer}>
          <Text style={styles.label}>Full Name *</Text>
            <TextInput
              style={styles.textInput}
              value={formData.fullName}
              onChangeText={(value) => handleInputChange('fullName', value)}
            placeholder="Enter your full name"
              placeholderTextColor="#8E8E93"
            />
          </View>

          {/* Date of Birth */}
          <View style={styles.inputContainer}>
          <Text style={styles.label}>Date of Birth *</Text>
            <View style={styles.dateInputContainer}>
              <TextInput
                style={styles.dateInput}
                value={formData.dateOfBirth}
                onChangeText={(value) => handleInputChange('dateOfBirth', value)}
              placeholder="YYYY-MM-DD"
                placeholderTextColor="#8E8E93"
              />
              <TouchableOpacity style={styles.calendarButton}>
                <Text style={styles.calendarIcon}>📅</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Gender */}
          <View style={styles.inputContainer}>
          <Text style={styles.label}>Gender *</Text>
            <View style={styles.genderContainer}>
            {['Male', 'Female', 'Other'].map((gender) => {
              const genderValue = gender.toLowerCase();
              return (
                <TouchableOpacity
                  key={gender}
                  style={styles.genderOption}
                  onPress={() => handleGenderSelect(gender)}>
                  <View style={styles.radioButton}>
                    {formData.gender === genderValue && (
                      <View style={styles.radioSelected} />
                    )}
                  </View>
                  <Text style={styles.genderText}>{gender}</Text>
                </TouchableOpacity>
              );
            })}
            </View>
          </View>

          {/* Phone Number */}
          <View style={styles.inputContainer}>
          <Text style={styles.label}>Phone Number *</Text>
            <View style={styles.phoneContainer}>
              <TouchableOpacity style={styles.countryCodeContainer}>
                <Text style={styles.flagIcon}>🇳🇵</Text>
                <Text style={styles.countryCode}>+977</Text>
                <Text style={styles.dropdownArrow}>▼</Text>
              </TouchableOpacity>
              <TextInput
                style={styles.phoneInput}
                value={formData.phoneNumber}
                onChangeText={(value) => handleInputChange('phoneNumber', value)}
                placeholder="98000000000"
                placeholderTextColor="#8E8E93"
                keyboardType="numeric"
              />
            </View>
          </View>

          {/* Email */}
          <View style={styles.inputContainer}>
          <Text style={styles.label}>Email *</Text>
            <TextInput
              style={styles.textInput}
              value={formData.email}
              onChangeText={(value) => handleInputChange('email', value)}
              placeholder="abc@gmail.com"
              placeholderTextColor="#8E8E93"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>
        </View>

        {/* Vehicle Information Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Vehicle Information</Text>
          
          {/* Vehicle Type */}
          <View style={styles.inputContainer}>
          <Text style={styles.label}>Vehicle Type *</Text>
          <TouchableOpacity 
            style={styles.dropdownContainer}
            onPress={() => setShowVehicleTypeModal(true)}>
            <Text style={[
              styles.dropdownText,
              formData.vehicleType ? { color: '#000000' } : { color: '#8E8E93' }
            ]}>
              {formData.vehicleType || 'Select Type'}
            </Text>
              <Text style={styles.dropdownArrow}>▼</Text>
            </TouchableOpacity>
          </View>

        {/* Vehicle Type Modal */}
        <Modal
          visible={showVehicleTypeModal}
          transparent={true}
          animationType="slide"
          onRequestClose={() => setShowVehicleTypeModal(false)}>
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={() => setShowVehicleTypeModal(false)}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Select Vehicle Type</Text>
              {vehicleTypes.map((type) => (
                <TouchableOpacity
                  key={type}
                  style={[
                    styles.modalOption,
                    formData.vehicleType === type && styles.modalOptionSelected
                  ]}
                  onPress={() => handleVehicleTypeSelect(type)}>
                  <Text style={[
                    styles.modalOptionText,
                    formData.vehicleType === type && styles.modalOptionTextSelected
                  ]}>
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </Text>
                  {formData.vehicleType === type && (
                    <Text style={styles.checkmark}>✓</Text>
                  )}
                </TouchableOpacity>
              ))}
              <TouchableOpacity
                style={styles.modalCancelButton}
                onPress={() => setShowVehicleTypeModal(false)}>
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </Modal>

          {/* Vehicle Make */}
          <View style={styles.inputContainer}>
          <Text style={styles.label}>Vehicle Make *</Text>
            <TextInput
              style={styles.textInput}
              value={formData.vehicleMake}
              onChangeText={(value) => handleInputChange('vehicleMake', value)}
              placeholder="e.g Toyota"
              placeholderTextColor="#8E8E93"
            />
          </View>

          {/* Vehicle Model */}
          <View style={styles.inputContainer}>
          <Text style={styles.label}>Vehicle Model *</Text>
            <TextInput
              style={styles.textInput}
              value={formData.vehicleModel}
              onChangeText={(value) => handleInputChange('vehicleModel', value)}
              placeholder="e.g Pulsar 150"
              placeholderTextColor="#8E8E93"
            />
          </View>

          {/* Year of Manufacture */}
          <View style={styles.inputContainer}>
          <Text style={styles.label}>Year of Manufacture *</Text>
            <TextInput
              style={styles.textInput}
              value={formData.yearOfManufacture}
              onChangeText={(value) => handleInputChange('yearOfManufacture', value)}
              placeholder="e.g 2020"
              placeholderTextColor="#8E8E93"
              keyboardType="numeric"
            />
          </View>
        </View>

        {/* Continue Button */}
      <TouchableOpacity style={styles.continueButton} onPress={handleContinue}>
            <Text style={styles.continueButtonText}>Continue</Text>
          </TouchableOpacity>

      <View style={styles.bottomSpacing} />
        </View>
  );

  // Render Step 2: Driving License
  const renderStep2 = () => (
    <View style={styles.content}>
      <Text style={styles.instructionText}>Upload your Driving License</Text>

      {/* Front License Upload */}
      <View style={styles.uploadAreaDouble}>
        {licenseImages.front ? (
          <>
            <Image source={{ uri: licenseImages.front }} style={styles.imagePreviewDouble} />
            <TouchableOpacity
              style={styles.uploadButton}
              onPress={() => handleImagePicker('license', 'front')}>
              <Text style={styles.uploadIcon}>↑</Text>
              <Text style={styles.uploadButtonText}>Front</Text>
            </TouchableOpacity>
          </>
        ) : (
          <TouchableOpacity
            style={styles.uploadButton}
            onPress={() => handleImagePicker('license', 'front')}>
            <Text style={styles.uploadIcon}>↑</Text>
            <Text style={styles.uploadButtonText}>Front</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.divider} />

      {/* Back License Upload */}
      <View style={styles.uploadAreaDouble}>
        {licenseImages.back ? (
          <>
            <Image source={{ uri: licenseImages.back }} style={styles.imagePreviewDouble} />
            <TouchableOpacity
              style={styles.uploadButton}
              onPress={() => handleImagePicker('license', 'back')}>
              <Text style={styles.uploadIcon}>↑</Text>
              <Text style={styles.uploadButtonText}>Back</Text>
            </TouchableOpacity>
          </>
        ) : (
          <TouchableOpacity
            style={styles.uploadButton}
            onPress={() => handleImagePicker('license', 'back')}>
            <Text style={styles.uploadIcon}>↑</Text>
            <Text style={styles.uploadButtonText}>Back</Text>
          </TouchableOpacity>
        )}
      </View>

      <Text style={styles.helperText}>
        Upload a valid, non-expired driver's license that matches your name and vehicle.
      </Text>

      {/* Action Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.reUploadButton}
          onPress={() => {
            setLicenseImages({ front: null, back: null });
          }}>
          <Text style={styles.reUploadButtonText}>Re-upload</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.submitButton} onPress={handleContinue}>
          <Text style={styles.submitButtonText}>Submit</Text>
        </TouchableOpacity>
      </View>

              <View style={styles.bottomSpacing} />
    </View>
  );

  // Render Step 3: Vehicle Registration
  const renderStep3 = () => (
    <View style={styles.content}>
      <Text style={styles.instructionText}>
        Upload your Vehicle Registration Certificate (Front page of your blue book)
      </Text>

      {/* Registration Upload */}
      <View style={styles.uploadArea}>
        {registrationImage ? (
          <>
            <Image source={{ uri: registrationImage }} style={styles.imagePreview} />
            <TouchableOpacity
              style={styles.uploadButton}
              onPress={() => handleImagePicker('registration')}>
              <Text style={styles.uploadIcon}>↑</Text>
              <Text style={styles.uploadButtonText}>Upload</Text>
            </TouchableOpacity>
          </>
        ) : (
          <TouchableOpacity
            style={styles.uploadButton}
            onPress={() => handleImagePicker('registration')}>
            <Text style={styles.uploadIcon}>↑</Text>
            <Text style={styles.uploadButtonText}>Upload</Text>
          </TouchableOpacity>
        )}
      </View>

      <Text style={styles.helperText}>
        This document proves that your vehicle is legally registered and road-ready.
      </Text>

      {/* Action Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.reUploadButton}
          onPress={() => setRegistrationImage(null)}>
          <Text style={styles.reUploadButtonText}>Re-upload</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.submitButton} onPress={handleContinue}>
          <Text style={styles.submitButtonText}>Submit</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.bottomSpacing} />
    </View>
  );

  // Render Step 4: Vehicle Insurance
  const renderStep4 = () => (
    <View style={styles.content}>
      <Text style={styles.instructionText}>Upload your Vehicle Insurance</Text>

      {/* Insurance Upload */}
      <View style={styles.uploadArea}>
        {insuranceImage ? (
          <>
            <Image source={{ uri: insuranceImage }} style={styles.imagePreview} />
            <TouchableOpacity
              style={styles.uploadButton}
              onPress={() => handleImagePicker('insurance')}>
              <Text style={styles.uploadIcon}>↑</Text>
              <Text style={styles.uploadButtonText}>Upload</Text>
            </TouchableOpacity>
          </>
        ) : (
          <TouchableOpacity
            style={styles.uploadButton}
            onPress={() => handleImagePicker('insurance')}>
            <Text style={styles.uploadIcon}>↑</Text>
            <Text style={styles.uploadButtonText}>Upload</Text>
          </TouchableOpacity>
        )}
      </View>

      <Text style={styles.helperText}>
        We require a valid insurance certificate for your vehicle to ensure rider and driver safety.
      </Text>

      {/* Skip Link */}
      <TouchableOpacity onPress={handleSkipInsurance}>
        <Text style={styles.skipLink}>Don't have vehicle insurance? Skip</Text>
      </TouchableOpacity>

      {/* Action Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.reUploadButton}
          onPress={() => {
            setInsuranceImage(null);
            setInsuranceSkipped(false);
          }}>
          <Text style={styles.reUploadButtonText}>Re-upload</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.submitButton}
          onPress={() => {
            if (insuranceImage || insuranceSkipped) {
              handleContinue();
            } else {
              Alert.alert('Error', 'Please upload insurance or skip this step');
            }
          }}>
          <Text style={styles.submitButtonText}>Submit</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.bottomSpacing} />
    </View>
  );

  // Render Step 5: Identity Card
  const renderStep5 = () => (
    <View style={styles.content}>
      <Text style={styles.instructionText}>
        Upload a photo of your National Identity Card or Citizenship
      </Text>

      {/* Front Identity Upload */}
      <View style={styles.uploadAreaDouble}>
        {identityImages.front ? (
          <>
            <Image source={{ uri: identityImages.front }} style={styles.imagePreviewDouble} />
            <TouchableOpacity
              style={styles.uploadButton}
              onPress={() => handleImagePicker('identity', 'front')}>
              <Text style={styles.uploadIcon}>↑</Text>
              <Text style={styles.uploadButtonText}>Front</Text>
            </TouchableOpacity>
          </>
        ) : (
          <TouchableOpacity
            style={styles.uploadButton}
            onPress={() => handleImagePicker('identity', 'front')}>
            <Text style={styles.uploadIcon}>↑</Text>
            <Text style={styles.uploadButtonText}>Front</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.divider} />

      {/* Back Identity Upload */}
      <View style={styles.uploadAreaDouble}>
        {identityImages.back ? (
          <>
            <Image source={{ uri: identityImages.back }} style={styles.imagePreviewDouble} />
            <TouchableOpacity
              style={styles.uploadButton}
              onPress={() => handleImagePicker('identity', 'back')}>
              <Text style={styles.uploadIcon}>↑</Text>
              <Text style={styles.uploadButtonText}>Back</Text>
            </TouchableOpacity>
          </>
        ) : (
          <TouchableOpacity
            style={styles.uploadButton}
            onPress={() => handleImagePicker('identity', 'back')}>
            <Text style={styles.uploadIcon}>↑</Text>
            <Text style={styles.uploadButtonText}>Back</Text>
          </TouchableOpacity>
        )}
      </View>

      <Text style={styles.helperText}>
        We use this to verify your identity. It must match the name on your license. Please click a clear photo and avoid using flash.
      </Text>

      {/* Action Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.reUploadButton}
          onPress={() => {
            setIdentityImages({ front: null, back: null });
          }}>
          <Text style={styles.reUploadButtonText}>Re-upload</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.submitButton} onPress={handleContinue}>
          <Text style={styles.submitButtonText}>Submit</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.bottomSpacing} />
    </View>
  );

  // Render Step 6: Vehicle Photos
  const renderStep6 = () => (
    <View style={styles.content}>
      <Text style={styles.instructionText}>Upload a photo of your vehicle with number plate</Text>

      {/* Front Vehicle Upload */}
      <View style={styles.uploadAreaDouble}>
        {vehicleImages.front ? (
          <>
            <Image source={{ uri: vehicleImages.front }} style={styles.imagePreviewDouble} />
            <TouchableOpacity
              style={styles.uploadButton}
              onPress={() => handleImagePicker('vehicle', 'front')}>
              <Text style={styles.uploadIcon}>↑</Text>
              <Text style={styles.uploadButtonText}>Front</Text>
            </TouchableOpacity>
          </>
        ) : (
          <TouchableOpacity
            style={styles.uploadButton}
            onPress={() => handleImagePicker('vehicle', 'front')}>
            <Text style={styles.uploadIcon}>↑</Text>
            <Text style={styles.uploadButtonText}>Front</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.divider} />

      {/* Back Vehicle Upload */}
      <View style={styles.uploadAreaDouble}>
        {vehicleImages.back ? (
          <>
            <Image source={{ uri: vehicleImages.back }} style={styles.imagePreviewDouble} />
            <TouchableOpacity
              style={styles.uploadButton}
              onPress={() => handleImagePicker('vehicle', 'back')}>
              <Text style={styles.uploadIcon}>↑</Text>
              <Text style={styles.uploadButtonText}>Back</Text>
            </TouchableOpacity>
          </>
        ) : (
          <TouchableOpacity
            style={styles.uploadButton}
            onPress={() => handleImagePicker('vehicle', 'back')}>
            <Text style={styles.uploadIcon}>↑</Text>
            <Text style={styles.uploadButtonText}>Back</Text>
          </TouchableOpacity>
        )}
      </View>

      <Text style={styles.helperText}>
        We use this to verify your identity. It must match the name on your license. Please click a clear photo and avoid using flash.
      </Text>

      {/* Action Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.reUploadButton}
          onPress={() => {
            setVehicleImages({ front: null, back: null });
          }}>
          <Text style={styles.reUploadButtonText}>Re-upload</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.submitButton}
          onPress={handleSubmit}
          disabled={isSubmitting}>
          {isSubmitting ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.submitButtonText}>Submit</Text>
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.bottomSpacing} />
    </View>
  );

  // Render Success Screen
  const renderSuccess = () => (
    <View style={[styles.content, { flex: 1, justifyContent: 'center', alignItems: 'center' }]}>
      <View style={{ alignItems: 'center', marginBottom: 40 }}>
        <View style={{
          width: 120,
          height: 120,
          borderRadius: 60,
          backgroundColor: '#10B981',
          justifyContent: 'center',
          alignItems: 'center',
          marginBottom: 24,
        }}>
          <Text style={{ fontSize: 60 }}>✓</Text>
        </View>
        <Text style={{
          fontSize: 24,
          color: '#FFFFFF',
          textAlign: 'center',
          marginBottom: 16,
          fontFamily: getFont('Poppins-Bold'),
        }}>
          Your details have been submitted and is under review
        </Text>
        <Text style={{
          fontSize: 14,
          color: '#FFFFFF',
          textAlign: 'center',
          opacity: 0.7,
          lineHeight: 20,
          fontFamily: getFont('Poppins-Regular'),
          marginBottom: 40,
        }}>
          You will be notified with application status or check the status by going to the{' '}
          <Text style={{ color: '#87CEEB' }}>Settings</Text>
        </Text>
      </View>

      <TouchableOpacity
        style={{
          backgroundColor: '#2563EB',
          borderRadius: 8,
          paddingVertical: 16,
          paddingHorizontal: 48,
          width: '100%',
          alignItems: 'center',
        }}
        onPress={() => navigation.navigate('HomePage')}>
        <Text style={{
          color: '#FFFFFF',
          fontSize: 18,
          fontFamily: getFont('Poppins-Bold'),
        }}>
          Explore the app
        </Text>
      </TouchableOpacity>
    </View>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return renderStep1();
      case 2:
        return renderStep2();
      case 3:
        return renderStep3();
      case 4:
        return renderStep4();
      case 5:
        return renderStep5();
      case 6:
        return renderStep6();
      case 7:
        return renderSuccess();
      default:
        return renderStep1();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      
      {/* Header */}
      {currentStep !== 7 && (
        <View style={styles.header}>
          <View style={styles.titleSection}>
            <TouchableOpacity style={styles.backButton} onPress={handleBack}>
              <Text style={styles.backArrow}>←</Text>
            </TouchableOpacity>
            <View style={styles.titleContainer}>
              <Text style={styles.title}>
                {currentStep === 1 ? 'Driver Pre-Registration' : 'Driver Registration'}
              </Text>
              <Text style={styles.stepText}>Step {currentStep} of 6</Text>
            </View>
          </View>
        </View>
      )}

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {renderCurrentStep()}
          </ScrollView>
    </SafeAreaView>
  );
};

