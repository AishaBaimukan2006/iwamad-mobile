import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { Redirect } from 'expo-router';
import { useAuth } from '../src/context/AuthContext';
import { signOutUser } from '../src/lib/auth';
import { decodeTokenPayload } from '../src/lib/jwt';

export default function AccountScreen() {
  const { user, status } = useAuth();
  const [minutes, setMinutes] = useState<number | null>(null);

  useEffect(() => {
    if (!user) {
      setMinutes(null);
      return;
    }
    user.getIdToken().then((token) => {
      const payload = decodeTokenPayload(token);
      setMinutes(Math.round((payload.exp * 1000 - Date.now()) / 60000));
    });
  }, [user]);

  if (status === 'loading') {
    return <Text style={styles.message}>Checking sign-in</Text>;
  }

  if (!user) {
    return <Redirect href="/login" />;
  }

  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.container}>
      <Text style={styles.title}>Signed in as {user.email}</Text>
      {minutes !== null && <Text>Token expires in {minutes} min</Text>}
      <Pressable
        onPress={() => signOutUser()}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Text style={styles.buttonText}>Sign out</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 12,
  },
  message: {
    padding: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  button: {
    minHeight: 44,
    paddingHorizontal: 24,
    borderRadius: 8,
    backgroundColor: '#2563eb',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});