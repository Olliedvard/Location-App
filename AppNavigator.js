import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';


import LocationsScreen from './components/LocationScreen.js';
import AddLocationScreen from './components/AddLocation.js';
import MapScreen from './components/MapScreen.js';

const Tab = createBottomTabNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator screenOptions={{ headerShown: false }}>
        <Tab.Screen name="Locations" component={LocationsScreen} />
        <Tab.Screen name="Add Location" component={AddLocationScreen} />
        <Tab.Screen name="Map" component={MapScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;