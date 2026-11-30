import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Alert,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import InputField from '../components/InputField';
import AppButton from '../components/AppButton';

export default function SignUpScreen({ onRegister, onGoToLogin }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = () => {
    if (!fullName.trim() || !email.trim() || !password.trim()) {
      Alert.alert('Error', 'Full Name, Email and Password are required');
      return;
    }
    onRegister({
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      password,
      dob,
      phone,
    });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <TouchableOpacity onPress={onGoToLogin}>
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Sign up</Text>
        <Text style={styles.subtitle}>Create an account to continue!</Text>

        <InputField
          label="Full Name"
          placeholder="Lois Becket"
          value={fullName}
          onChangeText={setFullName}
          autoCapitalize="words"
        />
        <InputField
          label="Email"
          placeholder="Loisbecket@gmail.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
        <InputField
          label="Birth of date"
          placeholder="18/03/2024"
          value={dob}
          onChangeText={setDob}
        />
        <InputField
          label="Phone Number"
          placeholder="(454) 726-0592"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />
        <InputField
          label="Set Password"
          placeholder="Enter password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <View style={{ marginTop: 8 }}>
          <AppButton title="Register" onPress={handleRegister} />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Already have an account? </Text>
          <TouchableOpacity onPress={onGoToLogin}>
            <Text style={styles.link}>Login</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  container: { padding: 24, paddingTop: 48 },
  back: { fontSize: 24, color: '#111827', marginBottom: 24 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#111827' },
  subtitle: { fontSize: 12, color: '#6B7280', marginTop: 4, marginBottom: 24 },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 16 },
  footerText: { fontSize: 12, color: '#6B7280' },
  link: { fontSize: 12, color: '#2F66F2', fontWeight: '600' },
});