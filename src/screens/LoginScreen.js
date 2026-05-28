import { router } from 'expo-router';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useState } from 'react';
import { Button, TextInput, View } from 'react-native';
import { auth } from '../../firebaseConfig';

export default function LoginScreen() {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {

    if (!email || !password) {
      alert('Email dan password harus diisi');
      return;
    }

    try {

      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      router.push('/chat');

    } catch (error) {

      alert(error.message);

    }
  };

  return (
    <View style={{ padding: 20 }}>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        style={{
          borderWidth: 1,
          marginBottom: 10,
          padding: 10
        }}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={{
          borderWidth: 1,
          marginBottom: 10,
          padding: 10
        }}
      />

      <Button
        title="Login"
        onPress={handleLogin}
      />

    </View>
  );
}