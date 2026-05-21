// app/product/[id].tsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Platform,
  Dimensions,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { useLocalSearchParams, router } from 'expo-router';
import { PRODUCTS } from '../../constants/mockData';
import { useCartStore } from '../../store/cartStore';
import { Colors, Spacing, Radius } from '../../constants/theme';

const { width } = Dimensions.get('window');

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const product = PRODUCTS.find((p) => p.id === id);
  const addItem = useCartStore((s) => s.addItem);

  const btnScale = useSharedValue(1);
  const btnStyle = useAnimatedStyle(() => ({ transform: [{ scale: btnScale.value }] }));

  if (!product) {
    return (
      <View style={[styles.root, { justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ color: Colors.textMuted }}>Produto não encontrado.</Text>
      </View>
    );
  }

  const handleAdd = () => {
    btnScale.value = withSpring(0.93, {}, () => { btnScale.value = withSpring(1); });
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      kcal: product.kcal,
      protein: product.protein,
      carbs: product.carbs,
    });
    router.push('/(tabs)/cart');
  };

  const macros = [
    { label: 'Calorias', value: product.kcal, unit: 'kcal', color: '#E8B86D' },
    { label: 'Proteína', value: product.protein, unit: 'g', color: '#86A67A' },
    { label: 'Carboidratos', value: product.carbs, unit: 'g', color: '#7A9EC4' },
    { label: 'Gorduras', value: product.fat, unit: 'g', color: '#C47A7A' },
  ];

  return (
    <View style={styles.root}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Image */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: product.image }} style={styles.image} />
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          {product.tag && (
            <View style={styles.tag}>
              <Text style={styles.tagText}>{product.tag}</Text>
            </View>
          )}
        </View>

        {/* Content */}
        <View style={styles.content}>
          <View style={styles.titleRow}>
            <Text style={styles.name}>{product.name}</Text>
            <Text style={styles.price}>R$ {product.price.toFixed(2)}</Text>
          </View>
          <Text style={styles.description}>{product.description}</Text>

          {/* Macros Grid */}
          <View style={styles.macrosSection}>
            <Text style={styles.sectionTitle}>Informações Nutricionais</Text>
            <View style={styles.macrosGrid}>
              {macros.map((m) => (
                <View key={m.label} style={[styles.macroCard, { borderLeftColor: m.color }]}>
                  <Text style={styles.macroVal}>{m.value}<Text style={styles.macroUnit}>{m.unit}</Text></Text>
                  <Text style={styles.macroLabel}>{m.label}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Info */}
          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>🥗 Ingredientes Frescos</Text>
            <Text style={styles.infoText}>
              Todos os nossos pratos são preparados diariamente com ingredientes selecionados,
              sem conservantes ou corantes artificiais. Embalagem sustentável e biodegradável.
            </Text>
          </View>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Bottom CTA */}
      <View style={styles.footer}>
        <Animated.View style={[{ flex: 1 }, btnStyle]}>
          <TouchableOpacity style={styles.addBtn} onPress={handleAdd} activeOpacity={0.85}>
            <Text style={styles.addBtnText}>Adicionar ao Carrinho · R$ {product.price.toFixed(2)}</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  imageContainer: { width: '100%', height: 300, position: 'relative' },
  image: { width: '100%', height: '100%', backgroundColor: Colors.cream },
  backBtn: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 56 : 36,
    left: Spacing.lg,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 20,
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: { fontSize: 20, color: Colors.primary },
  tag: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 56 : 36,
    right: Spacing.lg,
    backgroundColor: Colors.primary,
    borderRadius: Radius.full,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  tagText: { color: Colors.white, fontSize: 12, fontWeight: '700' },
  content: { padding: Spacing.lg },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.sm,
  },
  name: { fontSize: 24, fontWeight: '800', color: Colors.primary, flex: 1, letterSpacing: -0.5 },
  price: { fontSize: 22, fontWeight: '800', color: Colors.accent },
  description: { fontSize: 14, color: Colors.textMuted, lineHeight: 22, marginBottom: Spacing.xl },
  macrosSection: { marginBottom: Spacing.lg },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textMuted,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: Spacing.md,
  },
  macrosGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  macroCard: {
    flex: 1,
    minWidth: '44%',
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    padding: Spacing.md,
    borderLeftWidth: 4,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  macroVal: { fontSize: 22, fontWeight: '800', color: Colors.primary },
  macroUnit: { fontSize: 14, fontWeight: '400', color: Colors.textMuted },
  macroLabel: { fontSize: 12, color: Colors.textMuted, marginTop: 2 },
  infoCard: {
    backgroundColor: Colors.cream,
    borderRadius: Radius.lg,
    padding: Spacing.md,
  },
  infoTitle: { fontSize: 14, fontWeight: '700', color: Colors.primary, marginBottom: 8 },
  infoText: { fontSize: 13, color: Colors.textMuted, lineHeight: 20 },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Platform.OS === 'ios' ? 36 : 24,
    paddingTop: 16,
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    flexDirection: 'row',
  },
  addBtn: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.md,
    paddingVertical: 18,
    alignItems: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  addBtnText: { color: Colors.white, fontSize: 15, fontWeight: '700', letterSpacing: 0.5 },
});
