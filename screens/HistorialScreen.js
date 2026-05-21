import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';

const historialEjemplo = [
  { id: '1', texto: 'Hola, ¿cómo estás?', hora: '9:40 a.m.', favorito: true },
  { id: '2', texto: 'Mucho gusto, mi nombre es...', hora: '9:30 a.m.', favorito: false },
  { id: '3', texto: '¿En qué puedo ayudarte?', hora: '9:15 a.m.', favorito: false },
  { id: '4', texto: 'Gracias por tu ayuda', hora: '4:40 p.m.', favorito: false },
  { id: '5', texto: 'Nos vemos luego', hora: '3:20 p.m.', favorito: false },
];

export default function HistorialScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <ScrollView style={styles.contenido}>
        <Text style={styles.titulo}>Historial</Text>

        <Text style={styles.fechaLabel}>Hoy</Text>
        {historialEjemplo.slice(0, 3).map(item => (
          <View key={item.id} style={styles.item}>
            <View style={styles.itemInfo}>
              <Text style={styles.itemTexto}>{item.texto}</Text>
              <Text style={styles.itemHora}>{item.hora}</Text>
            </View>
            <Text style={styles.estrella}>{item.favorito ? '⭐' : '☆'}</Text>
          </View>
        ))}

        <Text style={styles.fechaLabel}>Ayer</Text>
        {historialEjemplo.slice(3).map(item => (
          <View key={item.id} style={styles.item}>
            <View style={styles.itemInfo}>
              <Text style={styles.itemTexto}>{item.texto}</Text>
              <Text style={styles.itemHora}>{item.hora}</Text>
            </View>
            <Text style={styles.estrella}>☆</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.tabBar}>
        <TouchableOpacity style={styles.tabItem} onPress={() => navigation.navigate('Home')}>
          <Text style={styles.tabIcono}>🏠</Text>
          <Text style={styles.tabLabel}>Inicio</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem}>
          <Text style={styles.tabIcono}>🕐</Text>
          <Text style={styles.tabLabelActivo}>Historial</Text>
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
  titulo: { fontSize: 24, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 24 },
  fechaLabel: { color: '#6B7280', fontSize: 12, marginBottom: 12, marginTop: 8 },
  item: {
    backgroundColor: '#111811',
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1F2F1F',
  },
  itemInfo: { flex: 1 },
  itemTexto: { color: '#FFFFFF', fontSize: 14, marginBottom: 4 },
  itemHora: { color: '#6B7280', fontSize: 12 },
  estrella: { fontSize: 20, marginLeft: 10 },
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