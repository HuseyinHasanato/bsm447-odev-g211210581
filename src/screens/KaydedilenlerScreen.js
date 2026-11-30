import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getFavorites, toggleFavorite } from '../storage/storage';

export default function KaydedilenlerScreen({ navigation }) {
  const [favorites, setFavorites] = useState([]);

  const loadFavorites = async () => {
    const list = await getFavorites();
    setFavorites(list);
  };

  useFocusEffect(
    useCallback(() => {
      loadFavorites();
    }, [])
  );

  const handleRemove = async (meal) => {
    const { updated } = await toggleFavorite(meal);
    setFavorites(updated);
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        navigation.navigate('Detay', {
          idMeal: item.idMeal,
          mealSummary: item,
        })
      }
    >
      {item.strMealThumb ? (
        <Image source={{ uri: item.strMealThumb }} style={styles.thumb} />
      ) : null}
      <View style={styles.info}>
        <View>
          <Text style={styles.title}>{item.strMeal}</Text>
          {item.savedAt ? (
            <Text style={styles.savedDate}>Kaydedildi: {item.savedAt}</Text>
          ) : null}
        </View>
        <TouchableOpacity
          style={styles.removeBtn}
          onPress={() => handleRemove(item)}
        >
          <Text style={styles.removeText}>Kaydedilenlerden çıkar</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={favorites}
        keyExtractor={(item) => String(item.idMeal)}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Henüz kaydedilmiş tarif yok.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  listContent: { padding: 14, paddingBottom: 28 },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
    elevation: 2,
  },
  thumb: { width: 90, height: 90 },
  info: { flex: 1, padding: 12, justifyContent: 'space-between' },
  title: { fontSize: 16, fontWeight: 'bold', color: '#222' },
  savedDate: { fontSize: 12, color: '#666', marginTop: 3 },
  removeBtn: {
    alignSelf: 'flex-start',
    backgroundColor: '#fadbd8',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
    marginTop: 6,
  },
  removeText: { color: '#922b21', fontSize: 12, fontWeight: 'bold' },
  emptyText: { textAlign: 'center', color: '#777', marginTop: 40, fontSize: 15 },
});