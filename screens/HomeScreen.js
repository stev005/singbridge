import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.contenido}>
        <Text style={styles.saludo}>¡Hola! 👋</Text>
        <Text style={styles.pregunta}>¿Qué deseas hacer hoy?</Text>

        <View style={styles.grid}>
          <TouchableOpacity style={styles.card}>
            <Text style={styles.icono}>📷</Text>
            <Text style={styles.cardTitulo}>Señas a texto</Text>
            <Text style={styles.cardSub}>Traducir lenguaje de señas a texto</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('TextToSign')}
          >
            <Text style={styles.icono}>⌨️</Text>
            <Text style={styles.cardTitulo}>Texto a señas</Text>
            <Text style={styles.cardSub}>Traducir texto a lenguaje de señas</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('Historial')}
          >
            <Text style={styles.icono}>🕐</Text>
            <Text style={styles.cardTitulo}>Historial</Text>
            <Text style={styles.cardSub}>Ver traducciones recientes</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('Informacion')}
          >
            <Text style={styles.icono}>ℹ️</Text>
            <Text style={styles.cardTitulo}>Información</Text>
            <Text style={styles.cardSub}>Aprende sobre la LSC</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.tabBar}>
        <TouchableOpacity style={styles.tabItem}>
          <Text style={styles.tabIconoActivo}>🏠</Text>
          <Text style={styles.tabLabelActivo}>Inicio</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem} onPress={() => navigation.navigate('Historial')}>
          <Text style={styles.tabIcono}>🕐</Text>
          <Text style={styles.tabLabel}>Historial</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem} onPress={() => navigation.navigate('Informacion')}>
          <Text style={styles.tabIcono}>ℹ️</Text>
          <Text style={styles.tabLabel}>Información</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem} onPress={() => navigation.navigate('Ajustes')}>
          <Text style={styles.tabIcono}>⚙️</Text>
          <Text style={styles.tabLabel}>Ajustes</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0F0A' },
  contenido: { flex: 1, paddingTop: 60, paddingHorizontal: 20 },
  saludo: { fontSize: 28, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 4 },
  pregunta: { fontSize: 14, color: '#9CA3AF', marginBottom: 30 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  card: {
    backgroundColor: '#111811',
    width: '48%',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#1F2F1F',
  },
  icono: { fontSize: 32, marginBottom: 12 },
  cardTitulo: { fontSize: 14, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 4 },
  cardSub: { fontSize: 11, color: '#6B7280', lineHeight: 16 },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#111811',
    borderTopWidth: 1,
    borderTopColor: '#1F2F1F',
    paddingBottom: 20,
    paddingTop: 10,
  },
  tabItem: { flex: 1, alignItems: 'center' },
  tabIconoActivo: { fontSize: 22 },
  tabIcono: { fontSize: 22 },
  tabLabelActivo: { fontSize: 10, color: '#22C55E', marginTop: 2 },
  tabLabel: { fontSize: 10, color: '#6B7280', marginTop: 2 },
});