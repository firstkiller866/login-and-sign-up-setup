import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import InputField from '../components/InputField';
import AppButton from '../components/AppButton';

export default function LoginScreen({ onLogin, onGoToSignUp }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.logo}>🟦 Logoipsum</Text>

        <Text style={styles.title}>Sign in to your{'\n'}Account</Text>
        <Text style={styles.subtitle}>Enter your email and password to log in</Text>

        <InputField
          label="Email"
          placeholder="Loisbecket@gmail.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
        <InputField
          label="Password"
          placeholder="Enter password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.forgotWrap}>
          <Text style={styles.link}>Forgot Password ?</Text>
        </TouchableOpacity>

        <AppButton
          title="Log In"
          onPress={() => onLogin(email.trim().toLowerCase(), password)}
        />

        <View style={styles.dividerRow}>
          <View style={styles.line} />
          <Text style={styles.or}>Or</Text>
          <View style={styles.line} />
        </View>

        <AppButton
          title="Continue with Google"
          variant="outline"
          icon="G"
          onPress={() => {}}
        />
        <AppButton
          title="Continue with Facebook"
          variant="outline"
          icon="f"
          onPress={() => {}}
        />

        <View style={styles.footer}>
          <Text style={styles.footerText}>Don't have an account? </Text>
          <TouchableOpacity onPress={onGoToSignUp}>
            <Text style={styles.link}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  container: { padding: 24, paddingTop: 48 },
  logo: { fontSize: 14, fontWeight: 'bold', color: '#111827', marginBottom: 24 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#111827' },
  subtitle: { fontSize: 12, color: '#6B7280', marginTop: 8, marginBottom: 24 },
  forgotWrap: { alignSelf: 'flex-end', marginBottom: 16, marginTop: -4 },
  link: { fontSize: 12, color: '#2F66F2', fontWeight: '600' },
  dividerRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 12 },
  line: { flex: 1, height: 1, backgroundColor: '#E5E7EB' },
  or: { marginHorizontal: 12, fontSize: 12, color: '#6B7280' },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
  footerText: { fontSize: 12, color: '#6B7280' },
});