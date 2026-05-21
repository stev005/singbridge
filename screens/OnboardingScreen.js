import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const slides = [
  {
    id: 1,
    icono: '📷',
    titulo: 'Traduce señas a texto en tiempo real',
    descripcion: 'Usa la cámara de tu dispositivo para reconocer el lenguaje de señas colombiano y convertirlo en texto.',
  },
  {
    id: 2,
    icono: '⌨️',
    titulo: 'Convierte texto en lenguaje de señas',
    descripcion: 'Escribe lo que deseas comunicar y la app lo mostrará en lenguaje de señas con videos y avatares.',
  },
  {
    id: 3,
    icono: '🇨🇴',
    titulo: 'Diseñado para Colombia (LSC)',
    descripcion: 'Apoyamos la inclusión y el acceso a la comunicación para la comunidad sorda en todo el país.',
  },
];

export default function OnboardingScreen({ navigation }) {
  const [actual, setActual] = useState(0);

  const siguiente = async () => {
    if (actual < slides.length - 1) {
      setActual(actual + 1);
    } else {
      await AsyncStorage.setItem('yaVioOnboarding', 'true');
      navigation.replace('Home');
    }
  };

  const slide = slides[actual];

  return (
    <View style={styles.container}>
      <View style={styles.contenido}>
        <Text style={styles.icono}>{slide.icono}</Text>
        <Text style={styles.titulo}>{slide.titulo}</Text>
        <Text style={styles.descripcion}>{slide.descripcion}</Text>
      </View>

      <View style={styles.dots}>
        {slides.map((_, i) => (
          <View key={i} style={[styles.dot, i === actual && styles.dotActivo]} />
        ))}
      </View>

      <TouchableOpacity style={styles.boton} onPress={siguiente}>
        <Text style={styles.botonTexto}>
          {actual < slides.length - 1 ? 'Siguiente' : 'Empezar'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0F0A',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 80,
    paddingHorizontal: 30,
  },
  contenido: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  icono: { fontSize: 80, marginBottom: 40 },
  titulo: { fontSize: 24, fontWeight: 'bold', color: '#FFFFFF', textAlign: 'center', marginBottom: 20 },
  descripcion: { fontSize: 15, color: '#9CA3AF', textAlign: 'center', lineHeight: 24 },
  dots: { flexDirection: 'row', marginBottom: 40 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#1F2F1F', marginHorizontal: 4 },
  dotActivo: { backgroundColor: '#22C55E', width: 24 },
  boton: {
    backgroundColor: '#22C55E',
    paddingHorizontal: 60,
    paddingVertical: 16,
    borderRadius: 30,
    width: '100%',
    alignItems: 'center',
  },
  botonTexto: { color: '#000', fontWeight: 'bold', fontSize: 16 },
});