// app/(auth)/register.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Colors, Spacing, Radius } from '../../constants/theme';

// Schema Zod
const schema = z.object({
  name: z.string().min(2, 'Nome muito curto'),
  email: z.string().email('E-mail inválido'),
  cep: z.string().min(8, 'CEP inválido').max(9),
  street: z.string().min(3, 'Endereço obrigatório'),
  password: z.string().min(6, 'Mínimo 6 caracteres'),
  confirm: z.string(),
}).refine((d) => d.password === d.confirm, {
  message: 'Senhas não coincidem',
  path: ['confirm'],
});

type FormData = z.infer<typeof schema>;

export default function RegisterScreen() {
  const [loadingCep, setLoadingCep] = useState(false);

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  // Busca endereço via ViaCEP
  const fetchCep = async (cep: string) => {
    const cleaned = cep.replace(/\D/g, '');
    if (cleaned.length !== 8) return;
    setLoadingCep(true);
    try {
      const res = await fetch(`https://viacep.com.br/ws/${cleaned}/json/`);
      const data = await res.json();
      if (!data.erro) {
        setValue('street', `${data.logradouro}, ${data.bairro} — ${data.localidade}/${data.uf}`);
      }
    } catch {
      // silently ignore
    } finally {
      setLoadingCep(false);
    }
  };

  const onSubmit = async (data: FormData) => {
    // Substitua pela chamada real à sua API
    console.log('Registrando:', data);
    await new Promise((r) => setTimeout(r, 1000));
    router.replace('/(tabs)/home');
  };

  const Field = ({
    name,
    label,
    placeholder,
    secureTextEntry,
    keyboardType,
    autoCapitalize,
    onBlurExtra,
  }: any) => (
    <View style={{ marginBottom: Spacing.md }}>
      <Text style={styles.label}>{label}</Text>
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={[styles.input, errors[name] && styles.inputError]}
            placeholder={placeholder}
            placeholderTextColor={Colors.textMuted}
            secureTextEntry={secureTextEntry}
            keyboardType={keyboardType || 'default'}
            autoCapitalize={autoCapitalize || 'sentences'}
            value={value}
            onChangeText={onChange}
            onBlur={() => {
              onBlur();
              if (onBlurExtra) onBlurExtra(value);
            }}
          />
        )}
      />
      {errors[name] && (
        <Text style={styles.errorText}>{errors[name]?.message as string}</Text>
      )}
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backText}>← Voltar</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Criar conta</Text>
          <Text style={styles.subtitle}>Junte-se ao ecossistema Lufruit</Text>
        </View>

        <Field name="name" label="Nome completo" placeholder="João Silva" />
        <Field
          name="email"
          label="E-mail"
          placeholder="seu@email.com"
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <Field
          name="cep"
          label="CEP"
          placeholder="00000-000"
          keyboardType="numeric"
          onBlurExtra={fetchCep}
        />
        <View style={{ marginBottom: Spacing.md }}>
          <Text style={styles.label}>Endereço {loadingCep && '(buscando...)'}</Text>
          <Controller
            control={control}
            name="street"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                style={[styles.input, errors.street && styles.inputError]}
                placeholder="Rua, Bairro — Cidade/UF"
                placeholderTextColor={Colors.textMuted}
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
              />
            )}
          />
          {errors.street && (
            <Text style={styles.errorText}>{errors.street?.message}</Text>
          )}
        </View>
        <Field
          name="password"
          label="Senha"
          placeholder="••••••••"
          secureTextEntry
          autoCapitalize="none"
        />
        <Field
          name="confirm"
          label="Confirmar senha"
          placeholder="••••••••"
          secureTextEntry
          autoCapitalize="none"
        />

        <TouchableOpacity
          style={[styles.btn, isSubmitting && styles.btnDisabled]}
          onPress={handleSubmit(onSubmit)}
          disabled={isSubmitting}
          activeOpacity={0.85}
        >
          <Text style={styles.btnText}>
            {isSubmitting ? 'Criando conta...' : 'Criar conta'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.background },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xl,
  },
  header: { marginBottom: Spacing.xl },
  backBtn: { marginBottom: Spacing.md },
  backText: { color: Colors.accent, fontSize: 14 },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.primary,
    letterSpacing: -0.5,
  },
  subtitle: { fontSize: 14, color: Colors.textMuted, marginTop: 4 },
  label: {
    fontSize: 11,
    fontWeight: '700',
    color: Colors.primary,
    letterSpacing: 1.2,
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
  btn: {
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
  btnDisabled: { opacity: 0.7 },
  btnText: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 1,
  },
});
