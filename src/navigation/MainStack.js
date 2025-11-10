import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { HomePage } from '../screens/HomePage';
import { DriverPreRegistration } from '../screens/DriverPreRegistration';
import { KRTCScreen } from '../screens/KRTCScreen';
import { DonateEconomistsScreen } from '../screens/DonateEconomistsScreen';
import { SatyayugPartyScreen } from '../screens/SatyayugPartyScreen';
import { DriverBenefitsScreen } from '../screens/DriverBenefitsScreen';
import { BookDetailsScreen } from '../screens/BookDetailsScreen';
import { PickupLocationScreen } from '../screens/PickupLocationScreen';

const Stack = createStackNavigator();

export const MainStack = () => {
  return (
    <Stack.Navigator
      initialRouteName="HomePage"
      screenOptions={{
        headerShown: false,
        gestureEnabled: true,
        animationEnabled: true,
        cardStyle: { backgroundColor: '#000000' },
      }}>
      <Stack.Screen name="HomePage" component={HomePage} screenOptions = {{headerShown:true}}/>
      <Stack.Screen name="DriverPreRegistration" component={DriverPreRegistration} />
      <Stack.Screen name="KRTCScreen" component={KRTCScreen} />
      <Stack.Screen name="DonateEconomistsScreen" component={DonateEconomistsScreen} />
      <Stack.Screen name="SatyayugPartyScreen" component={SatyayugPartyScreen} />
      <Stack.Screen name="DriverBenefitsScreen" component={DriverBenefitsScreen} />
      <Stack.Screen name="BookDetailsScreen" component={BookDetailsScreen} />
      <Stack.Screen name="PickupLocationScreen" component={PickupLocationScreen} />
    </Stack.Navigator>
  );
};
