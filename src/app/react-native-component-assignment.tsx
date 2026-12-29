
import React, { useState } from 'react';

import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  View,
  Image,
  TextInput,
  Pressable,
  ScrollView,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, FontAwesome } from '@expo/vector-icons';

const Index = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSignIn = () => {
    console.log('Email:', email);
    console.log('Password:', password);
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >

          {/* Logo */}
          <Image
            source={require('@/assets/expo.icon/Assets/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />

          {/* Heading */}
          <Text style={styles.heading}>Sign In</Text>

          <Text style={styles.subtitle}>
            Let's experience the joy of telecare AI.
          </Text>

          {/* Email Input */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email Address</Text>

            <View style={styles.inputContainer}>
              <Ionicons
                name="mail-outline"
                size={21}
                color="#555555"
              />

              <TextInput
                placeholder="elementary221b@gmail.com"
                placeholderTextColor="#999999"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                style={styles.input}
              />
            </View>
          </View>

          {/* Password Input */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Password</Text>

            <View style={styles.inputContainer}>
              <Ionicons
                name="lock-closed-outline"
                size={21}
                color="#555555"
              />

              <TextInput
                placeholder="Enter your password..."
                placeholderTextColor="#999999"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                style={styles.input}
              />

              <Pressable
                onPress={() => setShowPassword(!showPassword)}
                hitSlop={10}
              >
                <Ionicons
                  name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                  size={21}
                  color="#999999"
                />
              </Pressable>
            </View>
          </View>

          {/* Sign In Button */}
          <Pressable
            style={styles.button}
            onPress={handleSignIn}
          >
            <Text style={styles.buttonText}>Sign In</Text>

            <Ionicons
              name="arrow-forward"
              size={21}
              color="#FFFFFF"
            />
          </Pressable>

          {/* Social Login */}
          <View style={styles.socialContainer}>

            <Pressable style={styles.socialButton}>
              <FontAwesome
                name="facebook"
                size={23}
                color="#222222"
              />
            </Pressable>

            <Pressable style={styles.socialButton}>
              <FontAwesome
                name="google"
                size={23}
                color="#222222"
              />
            </Pressable>

            <Pressable style={styles.socialButton}>
              <FontAwesome
                name="instagram"
                size={23}
                color="#222222"
              />
            </Pressable>

          </View>

          {/* Sign Up */}
          <View style={styles.signupContainer}>
            <Text style={styles.signupText}>
              Don't have an account?
            </Text>

            <Pressable>
              <Text style={styles.signupLink}>Sign Up.</Text>
            </Pressable>
          </View>

          {/* Forgot Password */}
          <Pressable style={styles.forgotContainer}>
            <Text style={styles.forgotText}>
              Forgot your password?
            </Text>
          </Pressable>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default Index;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F8F8F8',
  },

  content: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 30,
    justifyContent: 'center',
  },

 logo: {
  width: 65,
  height: 65,
  marginBottom: 25,
  alignSelf: 'center',
},

  heading: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#222222',
  },

  subtitle: {
    fontSize: 14,
    color: '#777777',
    marginTop: 8,
    marginBottom: 35,
  },

  inputGroup: {
    marginBottom: 20,
  },

  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#444444',
    marginBottom: 9,
  },

  inputContainer: {
    height: 53,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    paddingHorizontal: 16,
    gap: 12,
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },

  input: {
    flex: 1,
    fontSize: 14,
    color: '#333333',
  },

  button: {
    height: 53,
    backgroundColor: '#80C900',
    borderRadius: 25,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    marginTop: 5,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },

  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 15,
    marginTop: 38,
    marginBottom: 35,
  },

  socialButton: {
    width: 52,
    height: 52,
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
  },

  signupText: {
    fontSize: 13,
    color: '#555555',
  },

  signupLink: {
    fontSize: 13,
    color: '#80C900',
    fontWeight: '600',
  },

  forgotContainer: {
    alignItems: 'center',
    marginTop: 15,
  },

  forgotText: {
    fontSize: 13,
    color: '#80C900',
    textDecorationLine: 'underline',
  },

});
