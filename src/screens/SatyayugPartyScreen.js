import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  StyleSheet,
  ScrollView,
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
  contentText: {
    fontSize: 16,
    color: '#FFFFFF',
    lineHeight: 24,
    textAlign: 'left',
  },
});

export const SatyayugPartyScreen = () => {
  const navigation = useNavigation();

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>सत्ययुग समाज पार्टी को भोट किन्नु होस्</Text>
        <View style={{ width: 60 }} />
      </View>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.contentText}>
          Satyayug samaj party :{'\n'}
          Worlds most smart educated innovative political party{'\n'}
          because only economists, MBA and engineer are{'\n'}
          allowed to become minister, MP and mayor{'\n'}
          respectively. Others will not be allowed to enter party{'\n'}
          without passing the knowledge test of related field.{'\n'}
          देश बनाउने काम इन्जिनियर र एम बी ए को तथा देश चलाउने काम{'\n'}
          अर्थशास्त्री को ।{'\n\n'}
          
          Buy vote of satyayug Samaj party for Rs 151. If not, go{'\n'}
          vote to other party which will pay you money, Masu{'\n'}
          Chiura to vote them. We don't want your vote if you{'\n'}
          don't want to pay us Rs 151 donation. Also we need{'\n'}
          minimum 40 lakh member first. Then only we will{'\n'}
          register party and start taking your vote. Right now{'\n'}
          this party don't exist. We need minimum 50 crore{'\n'}
          donation so that economists, MBA and engineer can{'\n'}
          quit other jobs and start educating Nepal how to get{'\n'}
          free health education and legal services for entire life{'\n'}
          without insurance.{'\n\n'}
          
          A medical byawasayi NRN (Jay Sah) from USA want to{'\n'}
          open a political party where he won't be allowed to{'\n'}
          take any minister , MP or Mayor position because he{'\n'}
          is foreigner citizen. He will be only able to fire{'\n'}
          members who goes against the party manifesto. He{'\n'}
          is a medical byawasayi who is opening party for{'\n'}
          country not for himself. All economists, engines and{'\n'}
          MBA will be made to sign agreement, if they go{'\n'}
          against the manifesto, every money they received{'\n'}
          form public will have to be returned back with interest{'\n'}
          to the Satyayug Samaj Party .
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};
