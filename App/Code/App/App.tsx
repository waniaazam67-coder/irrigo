import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import LoginScreen from './src/screens/loginScreen';
import SignupScreen from './src/screens/SignupScreen';
import ForgotScreen from './src/screens/forgotScreen';
import HomeScreen from './src/screens/HomeScreen';
import WeatherScreen from './src/screens/WeatherScreen';
import PlantsScreen from './src/screens/PlantsScreen';
import ChatbotScreen from './src/screens/ChatbotScreen';
import HouseplantScreen from './src/screens/Houseplant';
import ZZPlantScreen from './src/screens/ZZPlant';
import SpiderplantScreen from './src/screens/Spiderplant';
import BirdofparadiseScreen from './src/screens/Birdofparadise';
import PlantOutdoorScreen from './src/screens/PlantOutdoor';
import LavenderScreen from './src/screens/Lavender';
import FiddleLeafFigScreen from './src/screens/FiddleLeafFig';
import HostasScreen from './src/screens/Hostas';
import MarigoldScreen from './src/screens/Marigold';
import BothScreen from './src/screens/Both';
import HydrangeaScreen from './src/screens/Hydrangea';
import AloeveraScreen from './src/screens/Aloevera';
import RosemeryScreen from './src/screens/Rosemery';
import RubberTreeScreen from './src/screens/RubberTree';
import ScannerScreen from './src/screens/Scanner';
import WaterPredictionScreen from './src/screens/WaterPrediction';
import NotificationsScreen from './src/screens/Notifications';
import StartScreen from './src/screens/StartScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="dark" />
        <Stack.Navigator initialRouteName="Start" screenOptions={{ headerShown: false, animation: 'slide_from_right', animationTypeForReplace: 'pop' }}>
          <Stack.Screen name="Start" component={StartScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Signup" component={SignupScreen} />
          <Stack.Screen name="Forgot" component={ForgotScreen} />
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Weather" component={WeatherScreen} />
          <Stack.Screen name="Plants" component={PlantsScreen} />
          <Stack.Screen name="Chatbot" component={ChatbotScreen} />
          <Stack.Screen name="Houseplant" component={HouseplantScreen} />
          <Stack.Screen name="ZZPlant" component={ZZPlantScreen} />
          <Stack.Screen name="Spiderplant" component={SpiderplantScreen} />
          <Stack.Screen name="Birdofparadise" component={BirdofparadiseScreen} />
          <Stack.Screen name="PlantOutdoor" component={PlantOutdoorScreen} />
          <Stack.Screen name="Lavender" component={LavenderScreen} />
          <Stack.Screen name="FiddleLeafFig" component={FiddleLeafFigScreen} />
          <Stack.Screen name="Hostas" component={HostasScreen} />
          <Stack.Screen name="Marigold" component={MarigoldScreen} />
          <Stack.Screen name="Both" component={BothScreen} />
          <Stack.Screen name="Hydrangea" component={HydrangeaScreen} />
          <Stack.Screen name="Aloevera" component={AloeveraScreen} />
          <Stack.Screen name="Rosemery" component={RosemeryScreen} />
          <Stack.Screen name="RubberTree" component={RubberTreeScreen} />
          <Stack.Screen name="Scanner" component={ScannerScreen} />
          <Stack.Screen name="WaterPrediction" component={WaterPredictionScreen} />
          <Stack.Screen name="Notifications" component={NotificationsScreen} />
          <Stack.Screen name="StartScreen" component={StartScreen} />
        </Stack.Navigator>
      </NavigationContainer>
      
    </SafeAreaProvider>
  );
}
