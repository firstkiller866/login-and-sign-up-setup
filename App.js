import React, { useState } from 'react';
import { Alert } from 'react-native';
import SignUpScreen from './screens/SignUpScreen';
import LoginScreen from './screens/LoginScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('signup'); // 'signup' | 'login'
  const [users, setUsers] = useState([]); // array of user objects

  const handleRegister = (newUser) => {
    const exists = users.some((u) => u.email === newUser.email);
    if (exists) {
      Alert.alert('Error', 'This email is already registered');
      return;
    }
    setUsers([...users, newUser]);
    Alert.alert('Success', 'Account created successfully');
    setCurrentScreen('login'); // show Login automatically
  };

  const handleLogin = (email, password) => {
    const found = users.find((u) => u.email === email && u.password === password);
    if (found) {
      Alert.alert('User login successfully');
    } else {
      Alert.alert('User not found');
    }
  };

  if (currentScreen === 'signup') {
    return (
      <SignUpScreen
        onRegister={handleRegister}
        onGoToLogin={() => setCurrentScreen('login')}
      />
    );
  }

  return (
    <LoginScreen
      onLogin={handleLogin}
      onGoToSignUp={() => setCurrentScreen('signup')}
    />
  );
}