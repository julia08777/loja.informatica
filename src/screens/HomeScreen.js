import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Logo */}
      <View style={styles.logoBox}>
        <Ionicons name="laptop-outline" size={64} color="#1E3A8A" />
        <Text style={styles.title}>TechNova Store</Text>
      </View>

      {/* Descrição */}
      <Text style={styles.description}>
        A TechNova é uma loja especializada em eletrônicos e acessórios para
        computador, oferecendo produtos de qualidade com preços acessíveis e
        descontos especiais no PIX.
      </Text>

      {/* Botões de Navegação */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Produtos')}
      >
        <Ionicons name="cart-outline" size={20} color="#FFF" />
        <Text style={styles.buttonText}>Produtos</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.buttonOutline]}
        onPress={() => navigation.navigate('Contato')}
      >
        <Ionicons name="call-outline" size={20} color="#1E3A8A" />
        <Text style={[styles.buttonText, styles.buttonOutlineText]}>Contato</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  logoBox: {
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginTop: 8,
  },
  description: {
    fontSize: 16,
    color: '#374151',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 22,
  },
  button: {
    flexDirection: 'row',
    backgroundColor: '#1E3A8A',
    width: '100%',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    gap: 8,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  buttonOutline: {
    backgroundColor: '#FFF',
    borderWidth: 2,
    borderColor: '#1E3A8A',
  },
  buttonOutlineText: {
    color: '#1E3A8A',
  },
});