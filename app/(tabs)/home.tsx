// app/(tabs)/home.tsx
import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Image,
  TextInput,
  Dimensions,
  Platform,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { router } from 'expo-router';
import { Colors, Spacing, Radius } from '../../constants/theme';
import { PRODUCTS, CATEGORIES, Product } from '../../constants/mockData';
import { useCartStore } from '../../store/cartStore';

const { width } = Dimensions.get('window');

function ProductCard({ item }: { item: Product }) {
  const addItem = useCartStore((s) => s.addItem);
  const scale = useSharedValue(1);
  const animStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const handleAdd = () => {
    scale.value = withSpring(0.92, {}, () => { scale.value = withSpring(1); });
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      kcal: item.kcal,
      protein: item.protein,
      carbs: item.carbs,
    });
  };

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.9}
      onPress={() => router.push({ pathname: '/product/[id]', params: { id: item.id } })}
    >
      <Image source={{ uri: item.image }} style={styles.cardImage} />
      {item.tag && (
        <View style={styles.tag}>
          <Text style={styles.tagText}>{item.tag}</Text>
        </View>
      )}
      <View style={styles.cardBody}>
        <Text style={styles.cardName} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.cardDesc} numberOfLines={2}>{item.description}</Text>

        {/* Macros row */}
        <View style={styles.macrosRow}>
          <MacroBadge label="Kcal" value={item.kcal} />
          <MacroBadge label="Prot" value={`${item.protein}g`} />
          <MacroBadge label="Carbs" value={`${item.carbs}g`} />
        </View>

        <View style={styles.cardFooter}>
          <Text style={styles.price}>R$ {item.price.toFixed(2)}</Text>
          <Animated.View style={animStyle}>
            <TouchableOpacity style={styles.addBtn} onPress={handleAdd}>
              <Text style={styles.addBtnText}>+</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

function MacroBadge({ label, value }: { label: string; value: string | number }) {
  return (
    <View style={styles.macroBadge}>
      <Text style={styles.macroValue}>{value}</Text>
      <Text style={styles.macroLabel}>{label}</Text>
    </View>
  );
}

export default function HomeScreen() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('featured');
  const totalItems = useCartStore((s) => s.totalItems());

  const filtered = PRODUCTS.filter((p) => {
    const matchCat = p.category === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && (search === '' || matchSearch);
  });

  const aiPicks = PRODUCTS.filter((p) => p.tag === 'IA Pick');

  return (
    <ScrollView style={styles.root} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Eat Fresh,</Text>
          <Text style={styles.headline}>Live Healthy 🌿</Text>
        </View>
        <TouchableOpacity
          style={styles.cartBtn}
          onPress={() => router.push('/(tabs)/cart')}
        >
          <Text style={styles.cartIcon}>🛒</Text>
          {totalItems > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{totalItems}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchRow}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar no cardápio..."
          placeholderTextColor={Colors.textMuted}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* AI Picks */}
      {aiPicks.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>✨ AI Personalized Picks</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {aiPicks.map((p) => (
              <TouchableOpacity
                key={p.id}
                style={styles.aiCard}
                onPress={() => router.push({ pathname: '/product/[id]', params: { id: p.id } })}
              >
                <Image source={{ uri: p.image }} style={styles.aiImage} />
                <Text style={styles.aiName}>{p.name}</Text>
                <Text style={styles.aiKcal}>{p.kcal} kcal</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}

      {/* Categories */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.catScroll}
        contentContainerStyle={styles.catContent}
      >
        {CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat.key}
            style={[styles.catBtn, activeCategory === cat.key && styles.catBtnActive]}
            onPress={() => setActiveCategory(cat.key)}
          >
            <Text style={[styles.catText, activeCategory === cat.key && styles.catTextActive]}>
              {cat.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Products Grid */}
      <View style={styles.grid}>
        {filtered.map((item) => (
          <ProductCard key={item.id} item={item} />
        ))}
        {filtered.length === 0 && (
          <Text style={styles.empty}>Nenhum item encontrado.</Text>
        )}
      </View>

      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: Spacing.lg,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: Spacing.md,
  },
  greeting: { fontSize: 14, color: Colors.textMuted },
  headline: { fontSize: 26, fontWeight: '800', color: Colors.primary, letterSpacing: -0.5 },
  cartBtn: { position: 'relative', padding: 8 },
  cartIcon: { fontSize: 24 },
  badge: {
    position: 'absolute',
    top: 2,
    right: 2,
    backgroundColor: Colors.accent,
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: { color: Colors.white, fontSize: 10, fontWeight: '700' },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: Spacing.lg,
    backgroundColor: Colors.white,
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: Spacing.lg,
  },
  searchIcon: { fontSize: 16, marginRight: 8 },
  searchInput: { flex: 1, fontSize: 14, color: Colors.textDark },
  section: { marginBottom: Spacing.lg },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.primary,
    marginLeft: Spacing.lg,
    marginBottom: Spacing.sm,
    letterSpacing: 0.3,
  },
  aiCard: {
    marginLeft: Spacing.lg,
    width: 120,
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  aiImage: { width: 120, height: 80, backgroundColor: Colors.cream },
  aiName: { fontSize: 12, fontWeight: '600', color: Colors.primary, margin: 8, marginBottom: 2 },
  aiKcal: { fontSize: 11, color: Colors.textMuted, marginHorizontal: 8, marginBottom: 8 },
  catScroll: { marginBottom: Spacing.md },
  catContent: { paddingHorizontal: Spacing.lg, gap: 8 },
  catBtn: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 8,
    borderRadius: Radius.full,
    backgroundColor: Colors.white,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  catBtnActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  catText: { fontSize: 13, color: Colors.textMuted, fontWeight: '500' },
  catTextActive: { color: Colors.white, fontWeight: '700' },
  grid: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 2,
  },
  cardImage: { width: '100%', height: 180, backgroundColor: Colors.cream },
  tag: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: Colors.primary,
    borderRadius: Radius.full,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  tagText: { color: Colors.white, fontSize: 11, fontWeight: '700' },
  cardBody: { padding: Spacing.md },
  cardName: { fontSize: 17, fontWeight: '700', color: Colors.primary, marginBottom: 4 },
  cardDesc: { fontSize: 13, color: Colors.textMuted, lineHeight: 18, marginBottom: 10 },
  macrosRow: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  macroBadge: {
    backgroundColor: Colors.cream,
    borderRadius: Radius.sm,
    paddingHorizontal: 10,
    paddingVertical: 6,
    alignItems: 'center',
  },
  macroValue: { fontSize: 13, fontWeight: '700', color: Colors.primary },
  macroLabel: { fontSize: 10, color: Colors.textMuted, marginTop: 1 },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: { fontSize: 18, fontWeight: '800', color: Colors.primary },
  addBtn: {
    backgroundColor: Colors.primary,
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtnText: { color: Colors.white, fontSize: 22, fontWeight: '300', lineHeight: 28 },
  empty: { textAlign: 'center', color: Colors.textMuted, marginTop: Spacing.xl },
});
