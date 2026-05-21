import { StyleSheet, Text, View, TouchableOpacity, Switch, ScrollView } from 'react-native';
import { useState } from 'react';

export default function AjustesScreen({ navigation }) {
  const [modoOscuro, setModoOscuro] = useState(true);
  const [vibracion, setVibracion] = useState(true);
  const [altoContraste, setAltoContraste] = useState(false);
  const [subtitulos, setSubtitulos] = useState(true);

  return (
    <View style={styles.container}>
      <ScrollView style={styles.contenido}>
        <Text style={styles.titulo}>Ajustes</Text>

        <Text style={styles.seccion}>Preferencias</Text>
        <View style={styles.card}>
          <View style={styles.fila}>
            <Text style={styles.filaIcono}>🌐</Text>
            <Text style={styles.filaTexto}>Idioma de la app</Text>
            <Text style={styles.filaValor}>Español</Text>
          </View>
          <View style={styles.separador} />
          <View style={styles.fila}>
            <Text style={styles.filaIcono}>🌙</Text>
            <Text style={styles.filaTexto}>Modo oscuro</Text>
            <Switch value={modoOscuro} onValueChange={setModoOscuro} trackColor={{ false: '#374151', true: '#22C55E' }} thumbColor="#FFFFFF" />
          </View>
          <View style={styles.separador} />
          <View style={styles.fila}>
            <Text style={styles.filaIcono}>🔤</Text>
            <Text style={styles.filaTexto}>Tamaño del texto</Text>
            <Text style={styles.filaValor}>Mediano</Text>
          </View>
        </View>

        <Text style={styles.seccion}>Accesibilidad</Text>
        <View style={styles.card}>
          <View style={styles.fila}>
            <Text style={styles.filaIcono}>📳</Text>
            <Text style={styles.filaTexto}>Vibración</Text>
            <Switch value={vibracion} onValueChange={setVibracion} trackColor={{ false: '#374151', true: '#22C55E' }} thumbColor="#FFFFFF" />
          </View>
          <View style={styles.separador} />
          <View style={styles.fila}>
            <Text style={styles.filaIcono}>🔆</Text>
            <Text style={styles.filaTexto}>Contraste alto</Text>
            <Switch value={altoContraste} onValueChange={setAltoContraste} trackColor={{ false: '#374151', true: '#22C55E' }} thumbColor="#FFFFFF" />
          </View>
          <View style={styles.separador} />
          <View style={styles.fila}>
            <Text style={styles.filaIcono}>💬</Text>
            <Text style={styles.filaTexto}>Subtítulos en videos</Text>
            <Switch value={subtitulos} onValueChange={setSubtitulos} trackColor={{ false: '#374151', true: '#22C55E' }} thumbColor="#FFFFFF" />
          </View>
        </View>

        <Text style={styles.seccion}>Acerca de</Text>
        <View style={styles.card}>
          <TouchableOpacity style={styles.fila}>
            <Text style={styles.filaIcono}>❓</Text>
            <Text style={styles.filaTexto}>Ayuda</Text>
            <Text style={styles.flecha}>›</Text>
          </TouchableOpacity>
          <View style={styles.separador} />
          <TouchableOpacity style={styles.fila}>
            <Text style={styles.filaIcono}>🤟</Text>
            <Text style={styles.filaTexto}>Acerca de SingBridge</Text>
            <Text style={styles.flecha}>›</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={styles.tabBar}>
        <TouchableOpacity style={styles.tabItem} onPress={() => navigation.navigate('Home')}>
          <Text style={styles.tabIcono}>🏠</Text>
          <Text style={styles.tabLabel}>Inicio</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem} onPress={() => navigation.navigate('Historial')}>
          <Text style={styles.tabIcono}>🕐</Text>
          <Text style={styles.tabLabel}>Historial</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem} onPress={() => navigation.navigate('Informacion')}>
          <Text style={styles.tabIcono}>ℹ️</Text>
          <Text style={styles.tabLabel}>Información</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem}>
          <Text style={styles.tabIcono}>⚙️</Text>
          <Text style={styles.tabLabelActivo}>Ajustes</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0F0A' },
  contenido: { flex: 1, paddingTop: 60, paddingHorizontal: 20 },
  titulo: { fontSize: 24, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 24 },
  seccion: { color: '#6B7280', fontSize: 12, marginBottom: 10, marginTop: 8 },
  card: {
    backgroundColor: '#111811',
    borderRadius: 16,
    paddingHorizontal: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#1F2F1F',
  },
  fila: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14 },
  filaIcono: { fontSize: 18, marginRight: 12 },
  filaTexto: { color: '#FFFFFF', fontSize: 14, flex: 1 },
  filaValor: { color: '#6B7280', fontSize: 14 },
  flecha: { color: '#6B7280', fontSize: 20 },
  separador: { height: 1, backgroundColor: '#1F2F1F' },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#111811',
    borderTopWidth: 1,
    borderTopColor: '#1F2F1F',
    paddingBottom: 20,
    paddingTop: 10,
  },
  tabItem: { flex: 1, alignItems: 'center' },
  tabIcono: { fontSize: 22 },
  tabLabelActivo: { fontSize: 10, color: '#22C55E', marginTop: 2 },
  tabLabel: { fontSize: 10, color: '#6B7280', marginTop: 2 },
});