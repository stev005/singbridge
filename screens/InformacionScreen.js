import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';

const recursos = [
  { id: '1', icono: '📖', titulo: 'Diccionario básico en LSC' },
  { id: '2', icono: '💬', titulo: 'Frases comunes' },
  { id: '3', icono: '🤝', titulo: 'Consejos para comunicarse con personas sordas' },
  { id: '4', icono: '🏢', titulo: 'Organizaciones en Colombia' },
];

export default function InformacionScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <ScrollView style={styles.contenido}>
        <Text style={styles.titulo}>Información</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitulo}>Sobre la Lengua de Señas Colombiana (LSC)</Text>
          <Text style={styles.cardTexto}>
            La LSC es la lengua natural de la comunidad sorda en Colombia. Tiene su propia gramática, vocabulario y expresiones.
          </Text>
          <TouchableOpacity style={styles.botonVerde}>
            <Text style={styles.botonVerdeTexto}>Conoce más</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.seccionTitulo}>Recursos útiles</Text>

        {recursos.map(item => (
          <TouchableOpacity key={item.id} style={styles.recursoItem}>
            <Text style={styles.recursoIcono}>{item.icono}</Text>
            <Text style={styles.recursoTexto}>{item.titulo}</Text>
            <Text style={styles.flecha}>›</Text>
          </TouchableOpacity>
        ))}

        <View style={styles.mensajeFinal}>
          <Text style={styles.mensajeTexto}>
            💚 La inclusión nos conecta a todos. Aprendamos y respetemos la diversidad.
          </Text>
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
        <TouchableOpacity style={styles.tabItem}>
          <Text style={styles.tabIcono}>ℹ️</Text>
          <Text style={styles.tabLabelActivo}>Información</Text>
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
  titulo: { fontSize: 24, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 24 },
  card: {
    backgroundColor: '#111811',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#1F2F1F',
  },
  cardTitulo: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold', marginBottom: 10 },
  cardTexto: { color: '#9CA3AF', fontSize: 14, lineHeight: 22, marginBottom: 16 },
  botonVerde: {
    backgroundColor: '#22C55E',
    padding: 10,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  botonVerdeTexto: { color: '#000', fontWeight: 'bold', fontSize: 13 },
  seccionTitulo: { color: '#9CA3AF', fontSize: 13, marginBottom: 12 },
  recursoItem: {
    backgroundColor: '#111811',
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1F2F1F',
  },
  recursoIcono: { fontSize: 20, marginRight: 12 },
  recursoTexto: { color: '#FFFFFF', fontSize: 14, flex: 1 },
  flecha: { color: '#6B7280', fontSize: 20 },
  mensajeFinal: {
    backgroundColor: '#0D1F0D',
    borderRadius: 16,
    padding: 20,
    marginTop: 8,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#1F2F1F',
  },
  mensajeTexto: { color: '#22C55E', fontSize: 14, lineHeight: 22, textAlign: 'center' },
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