// app/(tabs)/cart.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Platform,
  Alert,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  FadeIn,
  FadeOut,
  Layout,
} from 'react-native-reanimated';
import { router } from 'expo-router';
import { useCartStore } from '../../store/cartStore';
import { Colors, Spacing, Radius } from '../../constants/theme';

type DeliveryMode = 'pickup' | 'ifood' | 'address';

export default function CartScreen() {
  const { items, updateQuantity, removeItem, total, totalKcal, totalProtein, totalCarbs, clearCart } =
    useCartStore();
  const [mode, setMode] = useState<DeliveryMode>('pickup');
  const [placing, setPlacing] = useState(false);

  const handleCheckout = async () => {
    if (items.length === 0) {
      Alert.alert('Carrinho vazio', 'Adicione itens antes de finalizar.');
      return;
    }
    setPlacing(true);
    // Substitua pela sua lógica de pedido real
    await new Promise((r) => setTimeout(r, 1500));
    clearCart();
    setPlacing(false);
    Alert.alert(
      '🎉 Pedido Confirmado!',
      `Modo: ${mode === 'pickup' ? 'Retirada Local' : mode === 'ifood' ? 'iFood' : 'Entrega'}\n\nSeu pedido está sendo preparado!`,
      [{ text: 'OK', onPress: () => router.replace('/(tabs)/home') }]
    );
  };

  const DeliveryOption = ({ id, icon, title, subtitle }: any) => (
    <TouchableOpacity
      style={[styles.deliveryOpt, mode === id && styles.deliveryOptActive]}
      onPress={() => setMode(id)}
    >
      <Text style={styles.deliveryIcon}>{icon}</Text>
      <View style={{ flex: 1 }}>
        <Text style={[styles.deliveryTitle, mode === id && styles.deliveryTitleActive]}>{title}</Text>
        <Text style={styles.deliverySubtitle}>{subtitle}</Text>
      </View>
      <View style={[styles.radio, mode === id && styles.radioActive]} />
    </TouchableOpacity>
  );

  return (
    <View style={styles.root}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.back}>←</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Carrinho</Text>
          {items.length > 0 && (
            <TouchableOpacity onPress={clearCart}>
              <Text style={styles.clearText}>Limpar</Text>
            </TouchableOpacity>
          )}
        </View>

        {items.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyEmoji}>🛒</Text>
            <Text style={styles.emptyTitle}>Carrinho vazio</Text>
            <Text style={styles.emptySubtitle}>Adicione itens do cardápio</Text>
            <TouchableOpacity style={styles.goBtn} onPress={() => router.back()}>
              <Text style={styles.goBtnText}>Ver Cardápio</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            {/* Items */}
            <View style={styles.section}>
              {items.map((item) => (
                <Animated.View
                  key={item.id}
                  entering={FadeIn}
                  exiting={FadeOut}
                  layout={Layout.springify()}
                  style={styles.cartItem}
                >
                  {item.image && (
                    <Image source={{ uri: item.image }} style={styles.itemImage} />
                  )}
                  <View style={{ flex: 1, marginLeft: 12 }}>
                    <Text style={styles.itemName}>{item.name}</Text>
                    <Text style={styles.itemPrice}>R$ {item.price.toFixed(2)}</Text>
                  </View>
                  <View style={styles.qtyRow}>
                    <TouchableOpacity
                      style={styles.qtyBtn}
                      onPress={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      <Text style={styles.qtyBtnText}>−</Text>
                    </TouchableOpacity>
                    <Text style={styles.qty}>{item.quantity}</Text>
                    <TouchableOpacity
                      style={styles.qtyBtn}
                      onPress={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      <Text style={styles.qtyBtnText}>+</Text>
                    </TouchableOpacity>
                  </View>
                </Animated.View>
              ))}
            </View>

            {/* Macro Summary */}
            <View style={styles.macroCard}>
              <Text style={styles.macroTitle}>Resumo Nutricional</Text>
              <View style={styles.macroRow}>
                <MacroItem label="Kcal" value={totalKcal()} />
                <MacroItem label="Proteína" value={`${totalProtein()}g`} />
                <MacroItem label="Carbs" value={`${totalCarbs()}g`} />
              </View>
            </View>

            {/* Delivery Mode */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Modalidade de Entrega</Text>
              <DeliveryOption
                id="pickup"
                icon="📍"
                title="Retirada Local"
                subtitle="Geolocalização da loja + horário"
              />
              <DeliveryOption
                id="ifood"
                icon="🛵"
                title="Entrega iFood"
                subtitle="Via iFood Marketplace API"
              />
              <DeliveryOption
                id="address"
                icon="🏠"
                title="Meu Endereço"
                subtitle="Cadastrado no perfil"
              />
            </View>

            {/* Total */}
            <View style={styles.totalCard}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>R$ {total().toFixed(2)}</Text>
            </View>
          </>
        )}

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* CTA */}
      {items.length > 0 && (
        <View style={styles.footer}>
          <TouchableOpacity
            style={[styles.checkoutBtn, placing && styles.checkoutBtnDisabled]}
            onPress={handleCheckout}
            disabled={placing}
            activeOpacity={0.85}
          >
            <Text style={styles.checkoutText}>
              {placing ? 'Processando...' : `Finalizar Pedido · R$ ${total().toFixed(2)}`}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

function MacroItem({ label, value }: { label: string; value: string | number }) {
  return (
    <View style={{ alignItems: 'center', flex: 1 }}>
      <Text style={{ fontSize: 18, fontWeight: '800', color: Colors.primary }}>{value}</Text>
      <Text style={{ fontSize: 12, color: Colors.textMuted }}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: Spacing.md,
  },
  back: { fontSize: 24, color: Colors.primary },
  title: { fontSize: 20, fontWeight: '800', color: Colors.primary },
  clearText: { fontSize: 13, color: Colors.error },
  empty: { alignItems: 'center', paddingTop: 80, paddingHorizontal: 32 },
  emptyEmoji: { fontSize: 64, marginBottom: 16 },
  emptyTitle: { fontSize: 20, fontWeight: '700', color: Colors.primary, marginBottom: 8 },
  emptySubtitle: { fontSize: 14, color: Colors.textMuted, marginBottom: 24 },
  goBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: Radius.full,
  },
  goBtnText: { color: Colors.white, fontWeight: '700' },
  section: { paddingHorizontal: Spacing.lg, marginBottom: Spacing.md },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.primary,
    marginBottom: Spacing.sm,
    letterSpacing: 0.3,
  },
  cartItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  itemImage: { width: 56, height: 56, borderRadius: Radius.sm, backgroundColor: Colors.cream },
  itemName: { fontSize: 14, fontWeight: '600', color: Colors.primary, marginBottom: 2 },
  itemPrice: { fontSize: 13, color: Colors.accent, fontWeight: '700' },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  qtyBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyBtnText: { fontSize: 18, color: Colors.primary, lineHeight: 22 },
  qty: { fontSize: 15, fontWeight: '700', color: Colors.primary, minWidth: 20, textAlign: 'center' },
  macroCard: {
    marginHorizontal: Spacing.lg,
    backgroundColor: Colors.primary,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
  },
  macroTitle: { color: Colors.accentLight, fontSize: 12, fontWeight: '600', letterSpacing: 1, marginBottom: 12 },
  macroRow: { flexDirection: 'row' },
  deliveryOpt: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    borderWidth: 1.5,
    borderColor: Colors.border,
    gap: 12,
  },
  deliveryOptActive: { borderColor: Colors.primary },
  deliveryIcon: { fontSize: 22 },
  deliveryTitle: { fontSize: 14, fontWeight: '600', color: Colors.textDark },
  deliveryTitleActive: { color: Colors.primary },
  deliverySubtitle: { fontSize: 12, color: Colors.textMuted, marginTop: 2 },
  radio: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: Colors.border,
  },
  radioActive: { borderColor: Colors.primary, backgroundColor: Colors.primary },
  totalCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.sm,
  },
  totalLabel: { fontSize: 16, color: Colors.textMuted },
  totalValue: { fontSize: 24, fontWeight: '800', color: Colors.primary },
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
  },
  checkoutBtn: {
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
  checkoutBtnDisabled: { opacity: 0.7 },
  checkoutText: { color: Colors.white, fontSize: 15, fontWeight: '700', letterSpacing: 0.5 },
});
