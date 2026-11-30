import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Linking,
  StyleSheet,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getFavorites, toggleFavorite } from '../storage/storage';

function extractIngredients(meal) {
  if (!meal) return [];
  const items = [];
  for (let i = 1; i <= 20; i++) {
    const ing = (meal[`strIngredient${i}`] || '').trim();
    const meas = (meal[`strMeasure${i}`] || '').trim();
    if (ing) {
      items.push(meas ? `${meas} - ${ing}` : ing);
    }
  }
  return items;
}

function formatSavedDate(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  const day = pad(date.getDate());
  const month = pad(date.getMonth() + 1);
  const year = date.getFullYear();
  const hours = pad(date.getHours());
  const minutes = pad(date.getMinutes());
  return `${day}.${month}.${year} ${hours}:${minutes}`;
}

export default function DetayScreen({ route }) {
  const { idMeal, mealSummary } = route.params || {};
  const targetId = idMeal || mealSummary?.idMeal;

  const [detail, setDetail] = useState(mealSummary || null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isSaved, setIsSaved] = useState(false);

  const loadDetail = async () => {
    if (!targetId) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${targetId}`
      );
      if (!res.ok) {
        throw new Error('Detay alınamadı');
      }
      const data = await res.json();
      const firstMeal = data?.meals?.[0];
      if (firstMeal) {
        setDetail(firstMeal);
      }
    } catch (err) {
      setError('Tarif detayı yüklenemedi.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDetail();
  }, [targetId]);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      getFavorites().then((favs) => {
        if (active) {
          setIsSaved(favs.some((item) => String(item.idMeal) === String(targetId)));
        }
      });
      return () => {
        active = false;
      };
    }, [targetId])
  );

  const handleToggleFavorite = async () => {
    const payload = {
      idMeal: String(detail?.idMeal || targetId),
      strMeal: detail?.strMeal || mealSummary?.strMeal || 'Tarif',
      strMealThumb: detail?.strMealThumb || mealSummary?.strMealThumb || '',
      savedAt: formatSavedDate(new Date()),
    };
    const result = await toggleFavorite(payload);
    setIsSaved(result.isSaved);
  };

  const handleOpenVideo = () => {
    if (detail?.strYoutube && detail.strYoutube.trim().length > 0) {
      Linking.openURL(detail.strYoutube.trim());
    }
  };

  if (loading && !detail) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#c0392b" />
      </View>
    );
  }

  if (error && !detail) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  const ingredients = extractIngredients(detail);
  const hasYoutube = Boolean(detail?.strYoutube && detail.strYoutube.trim());

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {detail?.strMealThumb ? (
        <Image source={{ uri: detail.strMealThumb }} style={styles.heroImage} />
      ) : null}

      <Text style={styles.title}>{detail?.strMeal}</Text>

      <View style={styles.metaRow}>
        {detail?.strCategory ? (
          <Text style={styles.badge}>Kategori: {detail.strCategory}</Text>
        ) : null}
        {detail?.strArea ? (
          <Text style={styles.badge}>Mutfak: {detail.strArea}</Text>
        ) : null}
      </View>

      <TouchableOpacity
        style={[styles.favBtn, isSaved ? styles.savedBtn : styles.unsavedBtn]}
        onPress={handleToggleFavorite}
      >
        <Text style={styles.favBtnText}>
          {isSaved ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
        </Text>
      </TouchableOpacity>

      {hasYoutube && (
        <TouchableOpacity style={styles.videoBtn} onPress={handleOpenVideo}>
          <Text style={styles.videoBtnText}>Videoyu aç</Text>
        </TouchableOpacity>
      )}

      <Text style={styles.sectionTitle}>Malzemeler</Text>
      {ingredients.length > 0 ? (
        ingredients.map((line, index) => (
          <Text key={`${line}-${index}`} style={styles.ingredientItem}>
            - {line}
          </Text>
        ))
      ) : (
        <Text style={styles.bodyText}>Malzeme bilgisi bulunamadı.</Text>
      )}

      <Text style={styles.sectionTitle}>Hazırlanışı</Text>
      <Text style={styles.bodyText}>{detail?.strInstructions || ''}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { paddingBottom: 32 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  errorText: { color: '#c0392b', fontSize: 15 },
  heroImage: { width: '100%', height: 240 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#222', marginHorizontal: 16, marginTop: 14 },
  metaRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginHorizontal: 16, marginTop: 10 },
  badge: {
    backgroundColor: '#f2f3f4',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
    fontSize: 13,
    color: '#333',
  },
  favBtn: {
    marginHorizontal: 16,
    marginTop: 14,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  unsavedBtn: { backgroundColor: '#27ae60' },
  savedBtn: { backgroundColor: '#c0392b' },
  favBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 15 },
  videoBtn: {
    marginHorizontal: 16,
    marginTop: 10,
    paddingVertical: 11,
    borderRadius: 8,
    backgroundColor: '#1f618d',
    alignItems: 'center',
  },
  videoBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
    marginHorizontal: 16,
    marginTop: 20,
    marginBottom: 8,
  },
  ingredientItem: { fontSize: 14, color: '#333', marginHorizontal: 16, marginBottom: 5 },
  bodyText: { fontSize: 14, color: '#444', marginHorizontal: 16, lineHeight: 22 },
});