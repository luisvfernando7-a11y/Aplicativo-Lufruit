// app/(tabs)/profile.tsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Platform,
  Alert,
} from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { Colors, Spacing, Radius } from '../../constants/theme';

const schema = z.object({
  name: z.string().min(2, 'Nome obrigatório'),
  email: z.string().email('E-mail inválido'),
  phone: z.string().optional(),
  cep: z.string().min(8, 'CEP inválido'),
  street: z.string().min(3, 'Endereço obrigatório'),
});

type FormData = z.infer<typeof schema>;

export default function ProfileScreen() {
  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: 'João Silva',
      email: 'joao@email.com',
      phone: '(11) 99999-9999',
      cep: '01310-100',
      street: 'Av. Paulista, 1000 — Bela Vista — São Paulo/SP',
    },
  });

  const fetchCep = async (cep: string) => {
    const cleaned = cep.replace(/\D/g, '');
    if (cleaned.length !== 8) return;
    try {
      const res = await fetch(`https://viacep.com.br/ws/${cleaned}/json/`);
      const data = await res.json();
      if (!data.erro) {
        setValue('street', `${data.logradouro}, ${data.bairro} — ${data.localidade}/${data.uf}`, { shouldDirty: true });
      }
    } catch {}
  };

  const onSubmit = async (data: FormData) => {
    await new Promise((r) => setTimeout(r, 800));
    Alert.alert('✅ Perfil atualizado!');
  };

  const Field = ({ name, label, placeholder, keyboardType, secureTextEntry, onBlurExtra }: any) => (
    <View style={styles.fieldWrap}>
      <Text style={styles.label}>{label}</Text>
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={[styles.input, errors[name] && styles.inputError]}
            placeholder={placeholder}
            placeholderTextColor={Colors.textMuted}
            value={value}
            onChangeText={onChange}
            keyboardType={keyboardType || 'default'}
            secureTextEntry={secureTextEntry}
            onBlur={() => {
              onBlur();
              if (onBlurExtra) onBlurExtra(value);
            }}
          />
        )}
      />
      {errors[name] && <Text style={styles.errorText}>{errors[name]?.message as string}</Text>}
    </View>
  );

  return (
    <ScrollView style={styles.root} showsVerticalScrollIndicator={false}>
      {/* Avatar Header */}
      <View style={styles.avatarSection}>
        <View style={styles.avatar}>
          <Text style={styles.avatarEmoji}>👤</Text>
        </View>
        <Text style={styles.avatarName}>João Silva</Text>
        <Text style={styles.avatarSub}>Cliente Lufruit</Text>
      </View>

      {/* Form */}
      <View style={styles.form}>
        <Text style={styles.sectionTitle}>Dados Pessoais</Text>
        <Field name="name" label="Nome completo" placeholder="Seu nome" />
        <Field name="email" label="E-mail" placeholder="seu@email.com" keyboardType="email-address" />
        <Field name="phone" label="Telefone" placeholder="(11) 99999-9999" keyboardType="phone-pad" />

        <Text style={[styles.sectionTitle, { marginTop: Spacing.lg }]}>Endereço de Entrega</Text>
        <Field
          name="cep"
          label="CEP"
          placeholder="00000-000"
          keyboardType="numeric"
          onBlurExtra={fetchCep}
        />
        <Field name="street" label="Endereço" placeholder="Rua, Bairro — Cidade/UF" />

        {isDirty && (
          <TouchableOpacity
            style={[styles.saveBtn, isSubmitting && styles.saveBtnDisabled]}
            onPress={handleSubmit(onSubmit)}
            disabled={isSubmitting}
          >
            <Text style={styles.saveBtnText}>
              {isSubmitting ? 'Salvando...' : 'Salvar Alterações'}
            </Text>
          </TouchableOpacity>
        )}

        {/* Logout */}
        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() => {
            Alert.alert('Sair', 'Deseja sair da conta?', [
              { text: 'Cancelar', style: 'cancel' },
              { text: 'Sair', style: 'destructive', onPress: () => router.replace('/(auth)/login') },
            ]);
          }}
        >
          <Text style={styles.logoutText}>Sair da conta</Text>
        </TouchableOpacity>
      </View>

      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  avatarSection: {
    alignItems: 'center',
    paddingTop: Platform.OS === 'ios' ? 70 : 50,
    paddingBottom: Spacing.xl,
    backgroundColor: Colors.primary,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarEmoji: { fontSize: 36 },
  avatarName: { fontSize: 20, fontWeight: '800', color: Colors.white, letterSpacing: -0.3 },
  avatarSub: { fontSize: 13, color: Colors.accentLight, marginTop: 4 },
  form: { padding: Spacing.lg },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.textMuted,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: Spacing.md,
  },
  fieldWrap: { marginBottom: Spacing.md },
  label: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.primary,
    letterSpacing: 1,
    marginBottom: 6,
    textTransform: 'uppercase',
  },
  input: {
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: 14,
    fontSize: 15,
    color: Colors.textDark,
    backgroundColor: Colors.white,
  },
  inputError: { borderColor: Colors.error },
  errorText: { color: Colors.error, fontSize: 12, marginTop: 4 },
  saveBtn: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.md,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: Spacing.md,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  saveBtnDisabled: { opacity: 0.7 },
  saveBtnText: { color: Colors.white, fontSize: 15, fontWeight: '700', letterSpacing: 1 },
  logoutBtn: {
    borderWidth: 1.5,
    borderColor: Colors.error,
    borderRadius: Radius.md,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: Spacing.lg,
  },
  logoutText: { color: Colors.error, fontSize: 14, fontWeight: '600' },
});
