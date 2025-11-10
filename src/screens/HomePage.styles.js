import { StyleSheet, Platform } from 'react-native';

// Safe font family helper
const getFont = (fontName) => {
  try {
    // Only return font name if on iOS or Android
    // Returning undefined will cause React Native to skip the property
    if (Platform.OS === 'ios' || Platform.OS === 'android') {
      return fontName;
    }
  } catch (error) {
    console.warn('Font loading error:', error);
  }
  // Return undefined instead of null - React Native handles undefined better
  return undefined;
};

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#050505',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    backgroundColor: '#050505',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(37, 99, 235, 0.25)',
    zIndex: 10,
  },
  profileSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  profileLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileImage: {
    width: 52,
    height: 52,
    borderRadius: 26,
    marginRight: 12,
  },
  profileGreeting: {
    fontSize: 12,
    color: '#9CA3AF',
    marginBottom: 2,
    fontFamily: getFont('Poppins-Regular'),
  },
  profileText: {
    fontSize: 18,
    color: '#FFFFFF',
    fontFamily: getFont('Poppins-SemiBold'),
  },
  profileRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#1E293B',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
    borderWidth: 1,
    borderColor: '#2563EB',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  iconImage: {
    width: 20,
    height: 20,
    tintColor: '#FFFFFF',
  },
  topIcon: {
    fontSize: 20,
    color: '#FFFFFF',
    tintColor: '#FFFFFF',
    includeFontPadding: false,
  },
  heroBanner: {
    marginTop:10,
    marginHorizontal: 20,
    marginBottom: 24,
    backgroundColor: '#0B1120',
    borderRadius: 20,
    padding: 22,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 10,
  },
  heroTextBlock: {
    flex: 1,
    marginRight: 18,
  },
  heroLabel: {
    fontSize: 12,
    color: '#60A5FA',
    textTransform: 'uppercase',
    letterSpacing: 1.4,
    fontFamily: getFont('Poppins-Medium'),
  },
  heroTitle: {
    fontSize: 22,
    color: '#F9FAFB',
    marginTop: 6,
    marginBottom: 10,
    lineHeight: 28,
    fontFamily: getFont('Poppins-Bold'),
  },
  heroSubtitle: {
    fontSize: 14,
    color: '#CBD5F5',
    lineHeight: 20,
    fontFamily: getFont('Poppins-Regular'),
  },
  heroEmblem: {
    width: 96,
    height: 96,
  },
  facebookSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  facebookButton: {
    backgroundColor: '#1877F2',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 14,
  },
  facebookIconSymbol: {
    fontSize: 22,
    color: '#FFFFFF',
    marginRight: 10,
  },
  facebookText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: getFont('Poppins-Medium'),
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 28,
  },
  sectionTitle: {
    fontSize: 18,
    color: '#F3F4F6',
    marginBottom: 16,
    fontFamily: getFont('Poppins-SemiBold'),
  },
  adCard: {
    backgroundColor: '#E3A008',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 18,
    borderRadius: 18,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  cardLeft: {
    marginRight: 14,
  },
  cardIconWrapperGold: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: 'rgba(0,0,0,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  adIcon: {
    fontSize: 22,
    color: '#FFFFFF',
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 15,
    color: '#1F1F21',
    lineHeight: 20,
    fontFamily: getFont('Poppins-Medium'),
  },
  cardArrow: {
    width: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  adArrow: {
    fontSize: 22,
    color: '#1F1F21',
  },
  serviceCard: {
    backgroundColor: '#0D47A1',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 18,
    borderRadius: 18,
    marginBottom: 14,
    shadowColor: '#0A4FA3',
    shadowOpacity: 0.18,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  cardIconWrapperBlue: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 2,
  },
  serviceIcon: {
    fontSize: 22,
    color: '#FFFFFF',
  },
  cardTitleAlt: {
    fontSize: 16,
    color: '#FFFFFF',
    fontFamily: getFont('Poppins-Medium'),
  },
  serviceArrow: {
    fontSize: 22,
    color: '#FFFFFF',
  },
  socialSection: {
    paddingHorizontal: 20,
    marginBottom: 12,
    marginTop: 8,
  },
  socialHeading: {
    fontSize: 14,
    color: '#9CA3AF',
    marginBottom: 12,
    fontFamily: getFont('Poppins-Medium'),
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  socialButton: {
    width: 60,
    height: 60,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
  socialIcon: {
    fontSize: 26,
  },
  bottomSpacingLarge: {
    height: 60,
  },
});
