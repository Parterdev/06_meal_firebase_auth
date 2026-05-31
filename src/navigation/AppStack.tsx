import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {DetailScreen, HomeScreen} from '../screens';
import {AppStackParamList} from './types';

const Stack = createNativeStackNavigator<AppStackParamList>();

export function AppStack(): React.JSX.Element {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Detail" component={DetailScreen} />
    </Stack.Navigator>
  );
}