import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { useState } from 'react';

export default function TextToSignScreen({ navigation }) {
  const [texto, setTexto] = useState('');
  const maxCaracteres = 200;

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.botonAtras}>
        <Text style={styles.atras}>← Volver</Text>
      </TouchableOpacity>

      <Text style={styles.titulo}>Texto a señas</Text>
      <Text style={styles.subtitulo}>Escribe el texto que deseas traducir</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Buenos días, ¿cómo estás?"
          placeholderTextColor="#4B5563"
          value={texto}
          onChangeText={setTexto}
          maxLength={maxCaracteres}
          multiline
        />
        <Text style={styles.contador}>{texto.length}/{maxCaracteres}</Text>
      </View>

      <TouchableOpacity style={[styles.boton, !texto && styles.botonDesactivado]}>
        <Text style={styles.botonTexto}>Traducir</Text>
      </TouchableOpacity>

      {texto.length > 0 && (
        <View style={styles.resultadoContainer}>
          <Text style={styles.resultadoTitulo}>Traducción en lenguaje de señas</Text>
          <View style={styles.videoPlaceholder}>
            <Text style={styles.videoTexto}>🤟</Text>
            <Text style={styles.videoSub}>Aquí aparecerá el video de la seña</Text>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0F0A',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  botonAtras: { marginBottom: 20 },
  atras: { color: '#22C55E', fontSize: 16 },
  titulo: { fontSize: 24, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 4 },
  subtitulo: { fontSize: 14, color: '#9CA3AF', marginBottom: 24 },
  inputContainer: {
    backgroundColor: '#111811',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1F2F1F',
    padding: 16,
    marginBottom: 16,
  },
  input: {
    color: '#FFFFFF',
    fontSize: 16,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  contador: { color: '#4B5563', fontSize: 12, textAlign: 'right', marginTop: 8 },
  boton: {
    backgroundColor: '#22C55E',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 24,
  },
  botonDesactivado: { backgroundColor: '#1F2F1F' },
  botonTexto: { color: '#000', fontWeight: 'bold', fontSize: 16 },
  resultadoContainer: { marginTop: 8 },
  resultadoTitulo: { color: '#9CA3AF', fontSize: 14, marginBottom: 16 },
  videoPlaceholder: {
    backgroundColor: '#111811',
    borderRadius: 16,
    padding: 40,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1F2F1F',
  },
  videoTexto: { fontSize: 60, marginBottom: 12 },
  videoSub: { color: '#4B5563', fontSize: 13, textAlign: 'center' },
});
