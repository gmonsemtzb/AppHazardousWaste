import React, { useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import AuthService from '../services/authService';

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const isAuth = await AuthService.isAuthenticated();
    
    setTimeout(() => {
      if (isAuth) {
        router.replace('/home');
      } else {
        router.replace('/login');
      }
    }, 1000);
  };

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#00B300" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
});