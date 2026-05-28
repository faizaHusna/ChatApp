import {
    Button,
    FlatList,
    Image,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Text,
    TextInput,
    View
} from 'react-native';

import {
    SafeAreaView
} from 'react-native-safe-area-context';

import { useEffect, useState } from 'react';

import {
    onValue,
    push,
    ref
} from 'firebase/database';

import {
    signOut
} from 'firebase/auth';

import * as ImagePicker from 'expo-image-picker';

import { router } from 'expo-router';

import { auth, realtimeDb } from '../../firebaseConfig';

export default function ChatScreen() {

  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [image, setImage] = useState(null);

  // REALTIME LISTENER
  useEffect(() => {

    const messagesRef = ref(realtimeDb, 'messages');

    onValue(messagesRef, (snapshot) => {

      const data = snapshot.val();

      if (data) {

        const loadedMessages =
          Object.keys(data).map(key => ({
            id: key,
            ...data[key]
          }));

        setMessages(loadedMessages);

      } else {

        setMessages([]);

      }

    });

  }, []);

  // KIRIM PESAN
  const sendMessage = async () => {

    if (message === '' && !image) return;

    const messagesRef = ref(realtimeDb, 'messages');

    await push(messagesRef, {
      text: message,
      image: image || '',
      senderId: auth.currentUser.uid
    });

    setMessage('');
    setImage(null);
  };

  // PILIH FOTO
  const pickImage = async () => {

    const result =
      await ImagePicker.launchImageLibraryAsync({
        mediaTypes:
          ImagePicker.MediaTypeOptions.Images,
        quality: 1,
      });

    if (!result.canceled) {

      setImage(result.assets[0].uri);

    }
  };

  const handleLogout = async () => {

    await signOut(auth);

    router.replace('/');

  };

  return (

    <SafeAreaView style={{
      flex: 1,
      backgroundColor: '#fff'
    }}>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={
          Platform.OS === 'ios'
            ? 'padding'
            : 'height'
        }
      >

        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            padding: 20,
            paddingBottom: 100
          }}
        >

          <Text style={{
            fontSize: 22,
            fontWeight: 'bold',
            marginBottom: 15
          }}>
            Chat Realtime
          </Text>

          <Button
            title="Logout"
            onPress={handleLogout}
          />

          <View style={{ height: 15 }} />

          <FlatList
            data={messages}
            scrollEnabled={false}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (

                <View
                  style={{
                    marginBottom: 15,
                    padding: 10,
                    borderRadius: 10,

                    backgroundColor:
                      item.senderId === auth.currentUser.uid
                        ? '#DCF8C6'
                        : '#E5E5EA',

                   alignSelf:
                   item.senderId === auth.currentUser.uid
                     ? 'flex-end'
                     : 'flex-start',

                  maxWidth: '80%'
              }}
            >

                {
                  item.text !== '' && (
                    <Text style={{
                      fontSize: 16
                    }}>
                      {item.text}
                    </Text>
                  )
                }

                {
                  item.image !== '' && (
                    <Image
                      source={{ uri: item.image }}
                      style={{
                        width: 200,
                        height: 200,
                        marginTop: 10,
                        borderRadius: 10
                      }}
                    />
                  )
                }

              </View>

            )}
          />

          {
            image && (
              <Image
                source={{ uri: image }}
                style={{
                  width: 120,
                  height: 120,
                  marginBottom: 10,
                  borderRadius: 10,
                  alignSelf: 'center'
                }}
              />
            )
          }

          <TextInput
            placeholder="Ketik pesan..."
            value={message}
            onChangeText={setMessage}
            style={{
              borderWidth: 1,
              padding: 10,
              marginBottom: 10,
              borderRadius: 10
            }}
          />

          <Button
            title="Pilih Foto"
            onPress={pickImage}
          />

          <View style={{ height: 10 }} />

          <Button
            title="Kirim"
            onPress={sendMessage}
          />

        </ScrollView>

      </KeyboardAvoidingView>

    </SafeAreaView>
  );
}