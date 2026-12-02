import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Welcome from './src/screens/Welcome';
import Login from './src/screens/Login';
import Dashboard from './src/screens/Dashboard';
import Employees from './src/screens/Employees';
import EmployeeForm from './src/screens/EmployeeForm';
import Returns from './src/screens/Returns';
import Shortages from './src/screens/Shortages';
import { C } from './src/theme';

const Stack = createNativeStackNavigator();
export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: C.green }, headerTintColor: '#fff', headerTitleStyle: { fontWeight: '700' } }}>
        <Stack.Screen name="Welcome" component={Welcome} options={{ headerShown: false }} />
        <Stack.Screen name="Login" component={Login} options={{ headerShown: false }} />
        <Stack.Screen name="Dashboard" component={Dashboard} options={{ headerShown: false }} />
        <Stack.Screen name="Employees" component={Employees} options={{ title: 'Staff Records' }} />
        <Stack.Screen name="EmployeeForm" component={EmployeeForm} options={{ title: 'Employee Details' }} />
        <Stack.Screen name="Returns" component={Returns} options={{ title: 'Monthly Staff Returns' }} />
        <Stack.Screen name="Shortages" component={Shortages} options={{ title: 'Staffing Shortages' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
