import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import HomeScreen from './screens/HomeScreen';
import TextToSignScreen from './screens/TextToSignScreen';
import HistorialScreen from './screens/HistorialScreen';
import InformacionScreen from './screens/InformacionScreen';
import AjustesScreen from './screens/AjustesScreen';
import OnboardingScreen from './screens/OnboardingScreen';

const Stack = createNativeStackNavigator();

function SplashScreen({ navigation }) {
  useEffect(() => {
    const checkOnboarding = async () => {
      const yaVio = await AsyncStorage.getItem('yaVioOnboarding');
      setTimeout(() => {
        if (yaVio) {
          navigation.replace('Home');
        } else {
          navigation.replace('Onboarding');
        }
      }, 2500);
    };
    checkOnboarding();
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <Text style={styles.logo}>🤟</Text>
      <Text style={styles.titulo}>SINGBRIDGE</Text>
      <Text style={styles.subtitulo}>Conecta sin palabras</Text>
      <Text style={styles.descripcion}>
        Traductor de Lengua de Señas Colombiana
      </Text>
      <TouchableOpacity style={styles.boton}>
        <Text style={styles.botonTexto}>🇨🇴 Hecho para Colombia</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="TextToSign" component={TextToSignScreen} />
        <Stack.Screen name="Historial" component={HistorialScreen} />
        <Stack.Screen name="Informacion" component={InformacionScreen} />
        <Stack.Screen name="Ajustes" component={AjustesScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0F0A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: { fontSize: 80, marginBottom: 20 },
  titulo: { fontSize: 36, fontWeight: 'bold', color: '#22C55E', letterSpacing: 4 },
  subtitulo: { fontSize: 16, color: '#9CA3AF', marginTop: 8, marginBottom: 20 },
  descripcion: { fontSize: 14, color: '#6B7280', textAlign: 'center', paddingHorizontal: 40, marginBottom: 40 },
  boton: { backgroundColor: '#22C55E', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 25 },
  botonTexto: { color: '#000', fontWeight: 'bold', fontSize: 14 },
});