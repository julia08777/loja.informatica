import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ContatoScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Informações de Contato</Text>

      <View style={styles.card}>
        <View style={styles.row}>
          <Ionicons name="call" size={22} color="#1E3A8A" />
          <Text style={styles.text}>Telefone: (19) 3883-0000</Text>
        </View>

        <View style={styles.row}>
          <Ionicons name="logo-whatsapp" size={22} color="#059669" />
          <Text style={styles.text}>WhatsApp: (19) 99999-0000</Text>
        </View>

        <View style={styles.row}>
          <Ionicons name="location" size={22} color="#1E3A8A" />
          <Text style={styles.text}>Endereço: Rua das Flores, 123 - Centro</Text>
        </View>

        <View style={styles.row}>
          <Ionicons name="document-text" size={22} color="#1E3A8A" />
          <Text style={styles.text}>CNPJ: 12.345.678/0001-99</Text>
        </View>

        <View style={styles.row}>
          <Ionicons name="mail" size={22} color="#1E3A8A" />
          <Text style={styles.text}>E-mail: contato@technova.com.br</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 10,
    padding: 18,
    elevation: 2,
    gap: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  text: {
    fontSize: 16,
    color: '#374151',
    flex: 1,
  },
});