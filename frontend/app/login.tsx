import React, { useEffect, useState } from 'react';
import {
    StyleSheet,
    View,
    TextInput,
    Text,
    TouchableOpacity,
    Image,
    Alert,
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Keyboard,
    TouchableWithoutFeedback
} from 'react-native';
import { Ionicons } from '@expo/vector-icons'; // ← Cambiado
import { useRouter } from 'expo-router';
import AuthService from '../services/authService';
import { testBackendConnection } from '@/services/testConection';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwordVisible, setPasswordVisible] = useState(false);
    const [loading, setLoading] = useState(false);
    const router = useRouter(); // ← Solo Expo Router

    useEffect(() => {
        testBackendConnection();
    }, []);

    const togglePasswordVisibility = () => {
        setPasswordVisible(!passwordVisible);
    };

    const validarCampos = () => {
        if (!email.trim()) {
            Alert.alert('Error', 'Por favor ingresa tu correo electrónico');
            return false;
        }

        if (!email.includes('@')) {
            Alert.alert('Error', 'Por favor ingresa un correo válido');
            return false;
        }

        if (!password) {
            Alert.alert('Error', 'Por favor ingresa tu contraseña');
            return false;
        }

        if (password.length < 5) {
            Alert.alert('Error', 'La contraseña debe tener al menos 5 caracteres');
            return false;
        }

        return true;
    };

    const handleLogin = async () => {
        if (!validarCampos()) {
            return;
        }

        try {
            setLoading(true);

            const userData = await AuthService.login(
                email.trim().toLowerCase(),
                password
            );

            console.log('✅ Login exitoso:', userData);

            Alert.alert(
                '¡Bienvenido!',
                `Hola ${userData.nombreCompleto}`,
                [
                    {
                        text: 'OK',
                        onPress: () => router.replace('/home') // ← Cambiado
                    }
                ]
            );
        } catch (error: any) {
            console.error('❌ Error en login:', error);
            Alert.alert('Error de inicio de sesión', error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleRecuperarContrasena = () => {
        if (!email.trim()) {
            Alert.alert(
                'Recuperar Contraseña',
                'Por favor ingresa tu correo electrónico primero',
                [{ text: 'OK' }]
            );
            return;
        }

        Alert.alert(
            'Recuperar Contraseña',
            `¿Enviar email de recuperación a ${email}?`,
            [
                {
                    text: 'Cancelar',
                    style: 'cancel'
                },
                {
                    text: 'Enviar',
                    onPress: async () => {
                        try {
                            setLoading(true);
                            await AuthService.recuperarContrasena(email.trim().toLowerCase());
                            Alert.alert(
                                'Email Enviado',
                                'Revisa tu correo para restablecer tu contraseña'
                            );
                        } catch (error: any) {
                            Alert.alert('Error', error.message);
                        } finally {
                            setLoading(false);
                        }
                    }
                }
            ]
        );
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            style={styles.keyboardView}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
        >
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                <ScrollView
                    contentContainerStyle={styles.scrollViewContent}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                    bounces={false}
                >
                    <View style={styles.container}>
                        <View style={styles.rectangle} />

                        <View style={styles.contentContainer}>
                            <Image
                                source={require('../assets/imagenes_hw/logo_gpoenvio.png')}
                                style={styles.logo}
                            />
                            <Image
                                source={require('../assets/imagenes_hw/logo_hw.png')}
                                style={styles.wagon}
                            />
                            <Text style={styles.title}>INICIO DE SESIÓN</Text>

                            <Text style={styles.label1}>Correo Electrónico</Text>
                            <TextInput
                                style={styles.input1}
                                placeholder="Usuario@gpoenvirontex.com"
                                placeholderTextColor="#969695"
                                keyboardType="email-address"
                                autoCapitalize="none"
                                autoCorrect={false}
                                value={email}
                                onChangeText={setEmail}
                                editable={!loading}
                            />

                            <Text style={styles.label2}>Contraseña</Text>
                            <View style={styles.passwordContainer}>
                                <TextInput
                                    style={styles.passwordInput}
                                    placeholder="* * * * * * * * *"
                                    placeholderTextColor="#969695"
                                    secureTextEntry={!passwordVisible}
                                    value={password}
                                    onChangeText={setPassword}
                                    editable={!loading}
                                    onSubmitEditing={handleLogin}
                                />
                                <TouchableOpacity
                                    onPress={togglePasswordVisibility}
                                    style={styles.iconContainer}
                                    disabled={loading}
                                >
                                    <Ionicons
                                        name={passwordVisible ? "eye" : "eye-off"}
                                        size={24}
                                        color="#B0B0B0"
                                    />
                                </TouchableOpacity>
                            </View>

                            <TouchableOpacity
                                onPress={handleLogin}
                                style={[styles.button, loading && styles.buttonDisabled]}
                                disabled={loading}
                            >
                                {loading ? (
                                    <ActivityIndicator color="#00B300" size="large" />
                                ) : (
                                    <Image
                                        source={require('../assets/imagenes_hw/btn_sesion.png')}
                                        style={styles.buttonImage}
                                    />
                                )}
                            </TouchableOpacity>

                            <TouchableOpacity onPress={handleRecuperarContrasena} disabled={loading}>
                                <Text style={styles.footerText}>
                                    ¿Olvidaste tu contraseña?{' '}
                                    <Text style={{ fontWeight: 'bold' }}>Recupera aquí</Text>.
                                </Text>
                            </TouchableOpacity>
                        </View>

                        <View style={styles.rectangle} />
                    </View>
                </ScrollView>
            </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    keyboardView: {
        flex: 1,
        backgroundColor: '#fff',
    },
    scrollViewContent: {
        flexGrow: 1,
    },
    rectangle: {
        width: '100%',
        height: 100,
        backgroundColor: '#00B300',
        justifyContent: 'flex-end',
        alignItems: 'flex-end',
    },
    label1: {
        fontSize: 18,
        fontWeight: 'bold',
        alignSelf: 'flex-start',
        marginBottom: 5,
    },
    label2: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 5,
        alignSelf: 'flex-start',
        marginTop: 15,
    },
    input1: {
        width: '100%',
        height: 50,
        borderColor: '#B0B0B0',
        borderWidth: 1,
        borderRadius: 20,
        paddingHorizontal: 15,
        fontSize: 16,
        color: '#000',
    },
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    passwordContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderColor: '#B0B0B0',
        borderWidth: 1,
        borderRadius: 20,
        width: '100%',
        height: 50,
    },
    iconContainer: {
        paddingHorizontal: 10,
    },
    passwordInput: {
        flex: 1,
        paddingHorizontal: 15,
    },
    contentContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        width: '80%',
        paddingVertical: 20,
    },
    logo: {
        width: 265,
        height: 50,
        marginBottom: 20,
        marginTop: 15,
    },
    wagon: {
        width: 200,
        height: 100,
        marginTop: 10,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#008000',
        marginBottom: 25,
        marginTop: 60,
    },
    button: {
        width: '100%',
        height: 50,
        backgroundColor: '#ffffffff',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 5,
        marginTop: 10,
    },
    buttonDisabled: {
        opacity: 0.6,
    },
    buttonImage: {
        width: '100%',
        height: '150%',
        resizeMode: 'contain',
        marginTop: 40,
    },
    footerText: {
        marginTop: 50,
        marginBottom: 20,
        color: '#008000',
        textAlign: 'center',
    },
});