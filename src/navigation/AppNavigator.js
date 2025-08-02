import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import WelcomeScreen from '../screens/WelcomeScreen';
import DoctorLoginScreen from '../screens/DoctorLoginScreen';
import PatientLoginScreen from '../screens/PatientLoginScreen';
import SuccessScreen from '../screens/SuccessScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Welcome" screenOptions={{ headerShown: false }}>
                <Stack.Screen name="Welcome" component={WelcomeScreen} />
                <Stack.Screen
                    name="DoctorLogin"
                    component={DoctorLoginScreen}
                    options={{ headerShown: true, title: 'Doctor Login' }}
                />
                <Stack.Screen
                    name="PatientLogin"
                    component={PatientLoginScreen}
                    options={{ headerShown: true, title: 'Patient Login' }}
                />
                <Stack.Screen name="Success" component={SuccessScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
