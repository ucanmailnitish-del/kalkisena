import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
  Image,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import api from '../services/api';

const BOOK_TABS = ['About', 'Chapters', 'Reviews'];

const chapters = [
  { id: '1', title: 'Chapter 1 - Introduction to Economic Revolution' },
  { id: '2', title: 'Chapter 2 - Understanding Nepal’s Potential' },
  { id: '3', title: 'Chapter 3 - Strategic Policies for Growth' },
  { id: '4', title: 'Chapter 4 - Financial Roadmaps' },
  { id: '5', title: 'Chapter 5 - Implementing Change' },
];

const reviews = [
  {
    id: '1',
    title: 'Amazing and Intellectual Book',
    author: 'John Wattson',
    rating: '4.3+',
    review:
      'Lorem ipsum dolor sit amet consectetur. Tellus volutpat eget purus aliquam erat diam. Nulla sed egestas facilisis ornare quisque neque. Praesent vel sit id netus molestie tincidunt ut.',
  },
  {
    id: '2',
    title: 'Amazing and Intellectual Book',
    author: 'John Wattson',
    rating: '4.3+',
    review:
      'Lorem ipsum dolor sit amet consectetur. Tellus volutpat eget purus aliquam erat diam. Nulla sed egestas facilisis ornare quisque neque. Praesent vel sit id netus molestie tincidunt ut.',
  },
];

export const BookDetailsScreen = () => {
  const navigation = useNavigation();
  const [activeTab, setActiveTab] = useState('About');
  const [book, setBook] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const fetchBookDetails = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await api.request('/api/books', { method: 'GET' });

        if (!isMounted) {
          return;
        }

        if (response.success) {
          console.log('Books API raw response:', JSON.stringify(response, null, 2));
          const booksArray =
            response.data?.data?.books ??
            response.data?.books ??
            (Array.isArray(response.data?.data) ? response.data.data : null) ??
            (Array.isArray(response.data) ? response.data : null);

          const payload = Array.isArray(booksArray) && booksArray.length > 0
            ? booksArray[0]
            : response.data?.data?.book ||
              response.data?.book ||
              response.data?.data ||
              response.data;

          console.log('Selected book payload:', JSON.stringify(payload, null, 2));
          setBook(payload || null);
        } else {
          setError(response.error || 'Unable to load book details.');
        }
      } catch (fetchError) {
        setError(fetchError.message || 'Unable to load book details.');
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchBookDetails();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleBuyNow = () => {
    navigation.navigate('PickupLocationScreen');
  };

  const bookTitle =
    book?.title || book?.name || 'Kalki E-Book';
  const authorName =
    book?.author || book?.author_name || 'Dr. Uma Shankar Prasad';
  const description =
    book?.description ||
    book?.about ||
    book?.summary ||
    'Details about this book will be available soon.';
  const authorBio =
    book?.author_bio ||
    'Author details will be updated soon.';
const localCover = require('../../assets/images/kalki_book_cover.png');
const coverImage = localCover;
  const authorImage =
    api.resolveAssetUrl(book?.author_image) ||
    'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=120&q=60';
  console.log('Using local cover image asset');
  console.log('Resolved author image URL:', authorImage);
  const priceValue = Number(book?.price);
  const priceDisplay = Number.isFinite(priceValue)
    ? `Rs. ${priceValue.toLocaleString('en-IN')}`
    : 'Rs. 0';

  const renderTabContent = () => {
    if (isLoading) {
      return (
        <View style={[styles.sectionCard, styles.centerContent]}>
          <ActivityIndicator size="small" color="#3B82F6" />
          <Text style={styles.loadingText}>Loading book details...</Text>
        </View>
      );
    }

    if (error) {
      return (
        <View style={[styles.sectionCard, styles.centerContent]}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      );
    }

    switch (activeTab) {
      case 'Chapters':
        return (
          <View style={styles.sectionCard}>
            {chapters.map((chapter) => (
              <View key={chapter.id} style={styles.chapterRow}>
                <View style={styles.chapterBullet} />
                <Text style={styles.chapterText}>{chapter.title}</Text>
              </View>
            ))}
          </View>
        );
      case 'Reviews':
        return (
          <View style={styles.sectionCard}>
            {reviews.map((review) => (
              <View key={review.id} style={styles.reviewCard}>
                <View style={styles.reviewHeader}>
                  <View>
                    <Text style={styles.reviewTitle}>{review.title}</Text>
                    <Text style={styles.reviewAuthor}>by {review.author}</Text>
                  </View>
                  <View style={styles.reviewRating}>
                    <Text style={styles.reviewStars}>★★★★★</Text>
                    <Text style={styles.reviewScore}>{review.rating}</Text>
                  </View>
                </View>
                <Text style={styles.reviewBody}>
                  {review.review}{' '}
                  <Text style={styles.readMore}>Read More</Text>
                </Text>
              </View>
            ))}
          </View>
        );
      case 'About':
      default:
        return (
          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>About this Book</Text>
            <Text style={styles.sectionBody}>
              {description}{' '}
              <Text style={styles.readMore}>Read More</Text>
            </Text>

            <View style={styles.divider} />

            <View style={styles.authorRow}>
              <Image
                source={{
                  uri: authorImage,
                }}
                style={styles.authorAvatar}
              />
              <View>
                <Text style={styles.authorName}>{authorName}</Text>
                <Text style={styles.authorRole}>Author</Text>
              </View>
            </View>
            <Text style={styles.sectionBody}>
              {authorBio}{' '}
              <Text style={styles.readMore}>Read More</Text>
            </Text>
          </View>
        );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#060b1a" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconButton}>
          <Text style={styles.iconText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Kalki E-Book</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.iconButton}>
            <Text style={styles.iconText}>⤴</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Text style={styles.iconText}>🛒</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={{ paddingBottom: 140 }}
        showsVerticalScrollIndicator={false}>
        <View style={styles.coverWrapper}>
          <Image
            source={coverImage}
            defaultSource={localCover}
            onError={(event) => {
              console.warn('Cover image failed to load:', coverImage, event?.nativeEvent);
            }}
            style={styles.coverImage}
            resizeMode="cover"
          />
        </View>

        <View style={styles.detailsSection}>
          <Text style={styles.bookTitle}>{bookTitle}</Text>
          <Text style={styles.bookSubtitle}>
            by {authorName}
          </Text>
        </View>

        <View style={styles.tabBar}>
          {BOOK_TABS.map((tab) => {
            const isActive = tab === activeTab;
            return (
              <TouchableOpacity
                key={tab}
                style={[styles.tabButton, isActive && styles.tabButtonActive]}
                onPress={() => setActiveTab(tab)}>
                <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
                  {tab}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {renderTabContent()}
      </ScrollView>

      <View style={styles.bottomBar}>
        <View>
          <Text style={styles.priceLabel}>Price</Text>
          <Text style={styles.priceValue}>{priceDisplay}</Text>
        </View>
        <TouchableOpacity style={styles.buyButton} onPress={handleBuyNow}>
          <Text style={styles.buyButtonText}>Buy Now</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#040b18',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 16,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#0c1529',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  iconText: {
    color: '#FFFFFF',
    fontSize: 18,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  coverWrapper: {
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 24,
  },
  coverImage: {
    width: '70%',
    aspectRatio: 3 / 4,
    borderRadius: 16,
  },
  detailsSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  bookTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 8,
  },
  bookSubtitle: {
    color: '#9CA3AF',
    fontSize: 14,
    textAlign: 'center',
  },
  tabBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
    backgroundColor: '#0c1529',
    borderRadius: 16,
    padding: 6,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
  },
  tabButtonActive: {
    backgroundColor: '#1E293B',
  },
  tabLabel: {
    color: '#6B7280',
    fontSize: 14,
    fontWeight: '500',
  },
  tabLabelActive: {
    color: '#FFFFFF',
  },
  sectionCard: {
    backgroundColor: '#0c1529',
    borderRadius: 20,
    padding: 20,
  },
  centerContent: {
    alignItems: 'center',
  },
  loadingText: {
    color: '#A5B4FC',
    marginTop: 12,
    fontSize: 14,
  },
  errorText: {
    color: '#F87171',
    fontSize: 14,
    textAlign: 'center',
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  sectionBody: {
    color: '#A5B4FC',
    fontSize: 14,
    lineHeight: 22,
  },
  readMore: {
    color: '#4C6EF5',
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#1F2937',
    marginVertical: 20,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  authorAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  authorName: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  authorRole: {
    color: '#9CA3AF',
    fontSize: 13,
    marginTop: 2,
  },
  chapterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  chapterBullet: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#2563EB',
    marginRight: 12,
  },
  chapterText: {
    color: '#E5E7EB',
    fontSize: 14,
    flex: 1,
  },
  reviewCard: {
    backgroundColor: '#111d36',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  reviewTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
  },
  reviewAuthor: {
    color: '#9CA3AF',
    fontSize: 13,
  },
  reviewRating: {
    alignItems: 'flex-end',
  },
  reviewStars: {
    color: '#22C55E',
  },
  reviewScore: {
    color: '#FFFFFF',
    fontSize: 13,
    marginTop: 4,
  },
  reviewBody: {
    color: '#A5B4FC',
    fontSize: 14,
    lineHeight: 22,
  },
  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#0c1529',
    paddingHorizontal: 24,
    paddingVertical: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#1F2937',
  },
  priceLabel: {
    color: '#9CA3AF',
    fontSize: 12,
  },
  priceValue: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
    marginTop: 4,
  },
  buyButton: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 24,
  },
  buyButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});


