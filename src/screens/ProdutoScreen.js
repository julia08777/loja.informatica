import React, { useState } from 'react';
import {View,Text,StyleSheet,ScrollView,Image,TouchableOpacity,Alert,} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const LISTA_PRODUTOS = [
  {
    id: 1,
    nome: 'Fone Bluetooth',
    normal: 'R$ 200,00',
    pix: 'R$ 180,00',
    imagem: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
  },
  {
    id: 2,
    nome: 'Teclado Mecânico',
    normal: 'R$ 300,00',
    pix: 'R$ 270,00',
    imagem: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400',
  },
  {
    id: 3,
    nome: 'Mouse Sem Fio',
    normal: 'R$ 150,00',
    pix: 'R$ 135,00',
    imagem: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400',
  },
  {
    id: 4,
    nome: 'Smartwatch',
    normal: 'R$ 450,00',
    pix: 'R$ 405,00',
    imagem: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
  },
  {
    id: 5,
    nome: 'Caixa de Som',
    normal: 'R$ 250,00',
    pix: 'R$ 225,00',
    imagem: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400',
  },
];

export default function ProdutoScreen() {
  const [qtd, setQtd] = useState({ 1: 1, 2: 1, 3: 1, 4: 1, 5: 1 });

  const mudarQtd = (id, valor) => {
    const novaQtd = qtd[id] + valor;
    if (novaQtd >= 1) {
      setQtd({ ...qtd, [id]: novaQtd });
    }
  };

  return (
    <ScrollView style={styles.container}>
      {LISTA_PRODUTOS.map((item) => (
        <View key={item.id} style={styles.card}>
          <Image source={{ uri: item.imagem }} style={styles.image} />

          <Text style={styles.name}>{item.nome}</Text>
          <Text style={styles.normalPrice}>De: {item.normal}</Text>
          <Text style={styles.pixPrice}>PIX: {item.pix}</Text>

          {/* Controle de Quantidade */}
          <View style={styles.qtyRow}>
            <TouchableOpacity style={styles.qtyBtn} onPress={() => mudarQtd(item.id, -1)}>
              <Text style={styles.qtyBtnText}>-</Text>
            </TouchableOpacity>

            <Text style={styles.qtyNumber}>{qtd[item.id]}</Text>

            <TouchableOpacity style={styles.qtyBtn} onPress={() => mudarQtd(item.id, 1)}>
              <Text style={styles.qtyBtnText}>+</Text>
            </TouchableOpacity>
          </View>

          {/* Botão Adicionar */}
          <TouchableOpacity
            style={styles.buyBtn}
            onPress={() => Alert.alert('Aviso', 'Produto adicionado ao carrinho')}
          >
            <Ionicons name="cart" size={18} color="#FFF" />
            <Text style={styles.buyBtnText}>Adicionar ao Carrinho</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    padding: 16,
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 10,
    padding: 15,
    marginBottom: 16,
    elevation: 2,
  },
  image: {
    width: '100%',
    height: 150,
    borderRadius: 8,
    marginBottom: 10,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
  },
  normalPrice: {
    fontSize: 14,
    color: '#6B7280',
    textDecorationLine: 'line-through',
    marginTop: 4,
  },
  pixPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#059669',
    marginBottom: 10,
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  qtyBtn: {
    backgroundColor: '#E5E7EB',
    width: 32,
    height: 32,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyBtnText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  qtyNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    marginHorizontal: 15,
  },
  buyBtn: {
    flexDirection: 'row',
    backgroundColor: '#1E3A8A',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  buyBtnText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
});