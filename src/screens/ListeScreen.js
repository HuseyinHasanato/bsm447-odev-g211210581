import React, { useEffect, useMemo, useState, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { addSearchTerm, getSearchHistory } from '../storage/storage';

const API_URL = 'https://www.themealdb.com/api/json/v1/1/filter.php?a=Turkish';

export default function ListeScreen({ navigation }) {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState([]);

  const fetchMeals = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error('Veri alınamadı');
      }
      const data = await response.json();
      setMeals(Array.isArray(data.meals) ? data.meals : []);
    } catch (err) {
      setError('Yemekler yüklenirken hata oluştu. İnternet bağlantınızı kontrol edin.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMeals();
  }, []);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      getSearchHistory().then((history) => {
        if (active) setRecentSearches(history);
      });
      return () => {
        active = false;
      };
    }, [])
  );

  const filteredMeals = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return meals;
    return meals.filter((item) =>
      (item.strMeal || '').toLowerCase().includes(q)
    );
  }, [meals, searchQuery]);

  const handleSubmitSearch = async () => {
    if (!searchQuery.trim()) return;
    const updated = await addSearchTerm(searchQuery);
    setRecentSearches(updated);
  };

  const handleChipPress = async (term) => {
    setSearchQuery(term);
    const updated = await addSearchTerm(term);
    setRecentSearches(updated);
  };

  const renderMealItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        navigation.navigate('Detay', {
          idMeal: item.idMeal,
          mealSummary: item,
        })
      }
    >
      <Image source={{ uri: item.strMealThumb }} style={styles.thumbnail} />
      <View style={styles.cardInfo}>
        <Text style={styles.mealTitle}>{item.strMeal}</Text>
        <Text style={styles.subText}>Türk Mutfağı • Detay için dokunun</Text>
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#c0392b" />
        <Text style={styles.infoText}>Tarifler yükleniyor...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryBtn} onPress={fetchMeals}>
          <Text style={styles.retryText}>Tekrar Dene</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchInput}
        placeholder="Türk yemeği ara..."
        value={searchQuery}
        onChangeText={setSearchQuery}
        onSubmitEditing={handleSubmitSearch}
        returnKeyType="search"
        clearButtonMode="while-editing"
      />

      {recentSearches.length > 0 && (
        <View style={styles.chipsSection}>
          <Text style={styles.chipsLabel}>Son 5 Arama:</Text>
          <View style={styles.chipsRow}>
            {recentSearches.map((term) => (
              <TouchableOpacity
                key={term}
                style={styles.chip}
                onPress={() => handleChipPress(term)}
              >
                <Text style={styles.chipText}>{term}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      <FlatList
        data={filteredMeals}
        keyExtractor={(item) => String(item.idMeal)}
        renderItem={renderMealItem}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Aramanızla eşleşen tarif bulunamadı.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa', paddingTop: 12 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  infoText: { marginTop: 10, fontSize: 15, color: '#444' },
  errorText: { fontSize: 15, color: '#c0392b', textAlign: 'center', marginBottom: 12 },
  retryBtn: { backgroundColor: '#c0392b', paddingHorizontal: 18, paddingVertical: 10, borderRadius: 8 },
  retryText: { color: '#fff', fontWeight: 'bold' },
  searchInput: {
    backgroundColor: '#fff',
    marginHorizontal: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    fontSize: 15,
  },
  chipsSection: { marginHorizontal: 14, marginTop: 10 },
  chipsLabel: { fontSize: 12, color: '#666', marginBottom: 6, fontWeight: '600' },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    backgroundColor: '#fdecea',
    borderColor: '#e6b0aa',
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  chipText: { color: '#922b21', fontSize: 13, fontWeight: '500' },
  listContent: { padding: 14, paddingBottom: 28 },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  thumbnail: { width: 95, height: 95 },
  cardInfo: { flex: 1, padding: 12, justifyContent: 'center' },
  mealTitle: { fontSize: 16, fontWeight: 'bold', color: '#222', marginBottom: 4 },
  subText: { fontSize: 13, color: '#777' },
  emptyText: { textAlign: 'center', color: '#777', marginTop: 30, fontSize: 15 },
});