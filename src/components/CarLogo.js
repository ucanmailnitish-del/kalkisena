import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  carContainer: {
    width: 120,
    height: 40,
    position: 'relative',
    marginBottom: 10,
  },
  carBody: {
    width: 100,
    height: 30,
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#00BFFF',
    borderRadius: 15,
    position: 'absolute',
    top: 5,
    left: 10,
  },
  carFront: {
    width: 20,
    height: 30,
    backgroundColor: '#00BFFF',
    borderRadius: 10,
    position: 'absolute',
    top: 5,
    left: 0,
  },
  carRear: {
    width: 20,
    height: 30,
    backgroundColor: '#00FF7F',
    borderRadius: 10,
    position: 'absolute',
    top: 5,
    right: 0,
  },
  speedLines: {
    position: 'absolute',
    top: 15,
    left: -30,
    flexDirection: 'row',
    alignItems: 'center',
  },
  speedLine: {
    width: 15,
    height: 2,
    backgroundColor: '#00BFFF',
    marginRight: 5,
    borderRadius: 1,
  },
  speedLine2: {
    width: 20,
    height: 2,
    backgroundColor: '#00BFFF',
    marginRight: 5,
    borderRadius: 1,
  },
  speedLine3: {
    width: 25,
    height: 2,
    backgroundColor: '#00BFFF',
    marginRight: 5,
    borderRadius: 1,
  },
});

export const CarLogo = () => {
  return (
    <View style={styles.container}>
      <View style={styles.carContainer}>
        {/* Speed Lines */}
        <View style={styles.speedLines}>
          <View style={styles.speedLine} />
          <View style={styles.speedLine2} />
          <View style={styles.speedLine3} />
        </View>
        
        {/* Car Body */}
        <View style={styles.carBody} />
        <View style={styles.carFront} />
        <View style={styles.carRear} />
      </View>
    </View>
  );
};
