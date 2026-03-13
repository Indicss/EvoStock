import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Pressable,
} from 'react-native';
import { NavKey } from '../types/navigation';

type Props = {
  onNavigate: (key: NavKey) => void;
};

const Register = ({ onNavigate }: Props) => {
  const [showPassword, setShowPassword] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleRegister = async () => {
    try {
      setError('');
      setSuccess('');

      if (!name.trim() || !email.trim() || !password.trim()) {
        setError('Completează toate câmpurile.');
        return;
      }

      setLoading(true);

      const response = await fetch('http://localhost:5100/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          password: password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || 'Înregistrarea a eșuat.');
        return;
      }

      setSuccess(data.message || 'Cont creat cu succes.');
      setName('');
      setEmail('');
      setPassword('');

      setTimeout(() => {
        onNavigate('login');
      }, 1000);
    } catch (err) {
      console.error('Register error:', err);
      setError('Nu s-a putut face conexiunea cu serverul.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.mainPanel}>
        <View style={styles.glowTop} />
        <View style={styles.glowCenter} />

        <View style={styles.shapeTopRing} />
        <View style={styles.shapeLeftBlob} />
        <View style={styles.shapeLeftBlobSmall} />
        <View style={styles.shapeRightWave} />
        <View style={styles.shapeBottomRing} />
        <View style={styles.shapeBottomWave1} />
        <View style={styles.shapeBottomWave2} />
        <View style={styles.shapeBottomLeftLarge} />

        <View style={styles.card}>
          <Text style={styles.logo}>EvoStock</Text>

          <Text style={styles.title}>Register</Text>

          <View style={styles.inputWrapper}>
            <Text style={styles.label}>Full name</Text>
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="Your full name"
                placeholderTextColor="rgba(255,255,255,0.55)"
                value={name}
                onChangeText={setName}
              />
            </View>
          </View>

          <View style={styles.inputWrapper}>
            <Text style={styles.label}>Email</Text>
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="username@gmail.com"
                placeholderTextColor="rgba(255,255,255,0.55)"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />
            </View>
          </View>

          <View style={styles.inputWrapper}>
            <Text style={styles.label}>Password</Text>
            <View style={styles.passwordContainer}>
              <TextInput
                style={styles.passwordInput}
                placeholder="Password"
                placeholderTextColor="rgba(255,255,255,0.55)"
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
              />
              <Pressable onPress={() => setShowPassword(!showPassword)}>
                <Text style={styles.showText}>
                  {showPassword ? 'Hide' : 'Show'}
                </Text>
              </Pressable>
            </View>
          </View>

          {!!error && (
            <Text
              style={{
                color: '#fecaca',
                fontSize: 12,
                marginBottom: 10,
                textAlign: 'center',
                fontWeight: '600',
              }}
            >
              {error}
            </Text>
          )}

          {!!success && (
            <Text
              style={{
                color: '#bbf7d0',
                fontSize: 12,
                marginBottom: 10,
                textAlign: 'center',
                fontWeight: '600',
              }}
            >
              {success}
            </Text>
          )}

          <TouchableOpacity
            style={styles.signInButton}
            onPress={handleRegister}
            activeOpacity={0.9}
            disabled={loading}
          >
            <Text style={styles.signInButtonText}>
              {loading ? 'Creating account...' : 'Create account'}
            </Text>
          </TouchableOpacity>

          <Text style={styles.orText}>or continue with</Text>

          <View style={styles.socialRow}>
            <TouchableOpacity style={styles.socialBtn} activeOpacity={0.8}>
              <Text style={styles.socialText}>G</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.socialBtn} activeOpacity={0.8}>
              <Text style={styles.socialText}>GH</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.socialBtn} activeOpacity={0.8}>
              <Text style={styles.socialText}>f</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            onPress={() => onNavigate('login')}
            activeOpacity={0.8}
          >
            <Text style={styles.registerText}>
              Already have an account?{' '}
              <Text style={styles.registerLink}>Sign in</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0454B3',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mainPanel: {
    width: '90%',
    height: '84%',
    backgroundColor: 'rgba(3, 45, 98, 0.42)',
    borderRadius: 28,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },

  glowTop: {
    position: 'absolute',
    top: -30,
    left: '28%',
    width: 320,
    height: 220,
    borderRadius: 160,
    backgroundColor: 'rgba(40, 159, 255, 0.28)',
  },
  glowCenter: {
    position: 'absolute',
    top: '25%',
    left: '42%',
    width: 230,
    height: 230,
    borderRadius: 115,
    backgroundColor: 'rgba(0, 140, 255, 0.22)',
  },

  card: {
    width: 360,
    backgroundColor: 'rgba(255,255,255,0.10)',
    borderRadius: 28,
    paddingHorizontal: 26,
    paddingVertical: 30,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
    shadowColor: '#001a44',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.28,
    shadowRadius: 24,
    elevation: 10,
  },
  logo: {
    color: '#ffffff',
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 28,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  title: {
    color: '#ffffff',
    fontSize: 34,
    fontWeight: '800',
    marginBottom: 24,
  },

  inputWrapper: {
    marginBottom: 16,
  },
  label: {
    color: 'rgba(255,255,255,0.92)',
    fontSize: 13,
    marginBottom: 8,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  inputContainer: {
    height: 56,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
    justifyContent: 'center',
    paddingHorizontal: 16,
    shadowColor: '#001a44',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 14,
    elevation: 4,
  },
  input: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '500',
    paddingVertical: 0,
  },
  passwordContainer: {
    height: 56,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 16,
    paddingRight: 14,
    shadowColor: '#001a44',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 14,
    elevation: 4,
  },
  passwordInput: {
    flex: 1,
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '500',
    paddingVertical: 0,
  },
  showText: {
    color: '#dbeafe',
    fontSize: 12,
    fontWeight: '700',
  },

  signInButton: {
    backgroundColor: '#083B78',
    height: 52,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
    marginBottom: 22,
    shadowColor: '#001637',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.24,
    shadowRadius: 14,
    elevation: 5,
  },
  signInButtonText: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: '800',
  },
  orText: {
    color: '#e5efff',
    textAlign: 'center',
    fontSize: 13,
    marginBottom: 14,
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  socialBtn: {
    width: 88,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#002a66',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 3,
  },
  socialText: {
    color: '#111827',
    fontSize: 15,
    fontWeight: '800',
  },
  registerText: {
    color: '#dbeafe',
    textAlign: 'center',
    fontSize: 12,
    lineHeight: 18,
  },
  registerLink: {
    fontWeight: '800',
    color: '#ffffff',
  },

  shapeTopRing: {
    position: 'absolute',
    top: 36,
    left: '30%',
    width: 92,
    height: 92,
    borderWidth: 12,
    borderColor: 'rgba(56, 224, 255, 0.32)',
    borderRightColor: 'transparent',
    borderRadius: 46,
  },
  shapeLeftBlob: {
    position: 'absolute',
    left: 170,
    top: '35%',
    width: 110,
    height: 52,
    backgroundColor: 'rgba(212, 235, 255, 0.8)',
    borderRadius: 30,
    transform: [{ rotate: '-44deg' }],
    shadowColor: '#6bb9ff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.28,
    shadowRadius: 12,
    elevation: 3,
  },
  shapeLeftBlobSmall: {
    position: 'absolute',
    left: 180,
    top: '44%',
    width: 70,
    height: 34,
    backgroundColor: 'rgba(212, 235, 255, 0.72)',
    borderRadius: 20,
    transform: [{ rotate: '-44deg' }],
  },
  shapeRightWave: {
    position: 'absolute',
    right: 115,
    top: '28%',
    width: 120,
    height: 240,
    borderRadius: 80,
    borderWidth: 20,
    borderColor: 'rgba(0, 46, 109, 0.45)',
    borderLeftColor: 'transparent',
    borderBottomColor: 'transparent',
    transform: [{ rotate: '18deg' }],
  },
  shapeBottomRing: {
    position: 'absolute',
    left: 210,
    bottom: 72,
    width: 145,
    height: 145,
    borderRadius: 73,
    borderWidth: 18,
    borderColor: 'rgba(190, 235, 255, 0.34)',
    borderTopColor: 'transparent',
  },
  shapeBottomWave1: {
    position: 'absolute',
    right: 190,
    bottom: 128,
    width: 78,
    height: 26,
    backgroundColor: 'rgba(210,236,255,0.78)',
    borderRadius: 20,
    transform: [{ rotate: '10deg' }],
  },
  shapeBottomWave2: {
    position: 'absolute',
    right: 145,
    bottom: 86,
    width: 92,
    height: 24,
    backgroundColor: 'rgba(210,236,255,0.64)',
    borderRadius: 20,
    transform: [{ rotate: '10deg' }],
  },
  shapeBottomLeftLarge: {
    position: 'absolute',
    left: -25,
    bottom: -18,
    width: 180,
    height: 180,
    borderWidth: 18,
    borderColor: 'rgba(160, 210, 255, 0.10)',
    borderRadius: 60,
    transform: [{ rotate: '18deg' }],
  },
});

export default Register;
