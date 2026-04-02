import React, { useState } from 'react';
import { Text, StyleSheet, View, TextInput, TouchableOpacity, Image, ScrollView } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';

export default function ContactScreen() {
    // États pour le formulaire
    const [nom, setNom] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    // État pour le message de retour (succès ou erreur)
    const [statusMessage, setStatusMessage] = useState('');
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSend = () => {
        // Vérification si tous les champs sont remplis
        if (nom.trim() && email.trim() && message.trim()) {
            setIsSuccess(true);
            setStatusMessage(`Success : ${nom}, ${email}, ${message}`);
        } else {
            setIsSuccess(false);
            if (!nom){
                setStatusMessage("Erreur : Veuillez tapez un nom");
            }
            if (!email){
                setStatusMessage("Erreur : Veuillez tapez un email");
            }
            if (!message){
                setStatusMessage("Erreur : Veuillez tapez un message");
            }
        }
    };

    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.container}>
                <ScrollView contentContainerStyle={styles.scrollContainer}>

                    {/* Header avec Logo à gauche et Titre */}
                    <View style={styles.header}>
                        <Image
                            source={{ uri: 'https://imgs.search.brave.com/rIRTciy66TQH0cRRpYNgkfvtCBXSbcc2lV4-cYpmE_o/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdG9y/YWdlLmdvb2dsZWFw/aXMuY29tL3NwZWFr/bmFjdF9wcm9kL3Vz/ZXJzL2F2YXRhcnMv/aXNlbi1tZWRpdGVy/cmFuZWVfMTY4NDc0/MjE4Nl83MjI3LnBu/Zw' }}
                            style={styles.logo}
                            resizeMode="contain"
                        />
                        <Text style={styles.title}>Contactez-nous</Text>
                    </View>

                    {/* Formulaire */}
                    <View style={styles.form}>
                        <TextInput
                            style={styles.input}
                            placeholder="Nom"
                            value={nom}
                            onChangeText={setNom}
                        />
                        <TextInput
                            style={styles.input}
                            placeholder="Email"
                            keyboardType="email-address"
                            value={email}
                            onChangeText={setEmail}
                        />
                        <TextInput
                            style={[styles.input, styles.textArea]}
                            placeholder="Message"
                            multiline={true}
                            numberOfLines={4}
                            value={message}
                            onChangeText={setMessage}
                        />

                        {/* Bouton Envoyer stylisé (Bleu, texte blanc) */}
                        <TouchableOpacity style={styles.button} onPress={handleSend}>
                            <Text style={styles.buttonText}>Envoyer</Text>
                        </TouchableOpacity>

                        {/* Message de statut (Rouge ou Vert) */}
                        {statusMessage !== '' && (
                            <Text style={[
                                styles.statusFeedback,
                                { color: isSuccess ? '#2e7d32' : '#d32f2f' }
                            ]}>
                                {statusMessage}
                            </Text>
                        )}
                    </View>

                </ScrollView>
            </SafeAreaView>
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f9fa',
    },
    scrollContainer: {
        padding: 20,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 30,
    },
    logo: {
        width: 80,
        height: 80,
        marginRight: 15,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
    },
    form: {
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 10,
        elevation: 2, // ombre sur Android
        shadowColor: '#000', // ombre sur iOS
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    input: {
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 12,
        marginBottom: 15,
        fontSize: 14,
    },
    textArea: {
        height: 100,
        textAlignVertical: 'top', // Important pour Android
    },
    button: {
        backgroundColor: '#4e73df', // Bleu stylisé
        padding: 15,
        borderRadius: 25,
        alignItems: 'center',
        marginTop: 10,
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16,
    },
    statusFeedback: {
        marginTop: 20,
        textAlign: 'center',
        fontWeight: '500',
        fontSize: 14,
    }
});