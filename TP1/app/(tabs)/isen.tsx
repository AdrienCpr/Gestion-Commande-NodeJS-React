import React, { useState } from 'react';
import { Text, StyleSheet, TextInput, View, TouchableOpacity, Keyboard } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';

export default function App() {
    // États pour la calculatrice
    const [num1, setNum1] = useState('');
    const [num2, setNum2] = useState('');
    const [result, setResult] = useState("En attente de calcul...");

    // État pour la connexion (TP Login)
    const [isConnected, setIsConnected] = useState(false);

    // Fonction pour les raccourcis +5 / -5
    const quickAdjust = (value) => {
        const current = parseFloat(num1) || 0;
        setNum1((current + value).toString());
    };

    // Fonction de calcul
    const calculate = (operator) => {
        const n1 = parseFloat(num1);
        const n2 = parseFloat(num2);
        if (isNaN(n1) || isNaN(n2)) {
            setResult("Erreur : Entrez deux nombres");
            return;
        }
        let res;
        switch (operator) {
            case '+': res = n1 + n2; break;
            case '-': res = n1 - n2; break;
            case '*': res = n1 * n2; break;
            case '/': res = n2 !== 0 ? (n1 / n2).toFixed(2) : "Div. par 0 impossible"; break;
            default: return;
        }
        setResult(`Résultat : ${res}`);
        Keyboard.dismiss();
    };

    // Fonction demandée pour gérer l'affichage avec if...else
    const renderStatus = () => {
        let message, message2, textColor;

        if (isConnected) {
            message = "Vous êtes connecté";
            message2 = "Accès autorisé";
            textColor = "#4CAF50"; // Vert
        } else {
            message = "Vous êtes déconnecté";
            message2 = "Accès refusé";
            textColor = "#F44336"; // Rouge
        }

        return (
            <View style={styles.statusBox}>
                <Text style={[styles.statusText, { color: textColor }]}>{message}</Text>
                <Text style={[styles.statusSubText, { color: textColor }]}>{message2}</Text>
            </View>
        );
    };

    return (
        <SafeAreaProvider>
            <SafeAreaView style={styles.container}>
                <Text style={styles.titleText}>TP1 : Calculatrice & Login{'\n'}</Text>

                {/* --- Section Connexion (Nouveau) --- */}
                <View style={styles.loginSection}>
                    {renderStatus()}
                    <TouchableOpacity
                        style={styles.loginButton}
                        onPress={() => setIsConnected(!isConnected)}
                    >
                        <Text style={styles.buttonText}>
                            {isConnected ? "Se déconnecter" : "Se connecter"}
                        </Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.separator} />

                {/* --- Section Calculatrice --- */}
                <TextInput
                    style={styles.input}
                    placeholder="Premier nombre"
                    placeholderTextColor="#aaa"
                    keyboardType="numeric"
                    value={num1}
                    onChangeText={setNum1}
                />

                <View style={styles.buttonRow}>
                    <TouchableOpacity style={[styles.button, styles.quickButton]} onPress={() => quickAdjust(5)}>
                        <Text style={styles.buttonText}>+5</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.button, styles.quickButton]} onPress={() => quickAdjust(-5)}>
                        <Text style={styles.buttonText}>-5</Text>
                    </TouchableOpacity>
                </View>

                <TextInput
                    style={styles.input}
                    placeholder="Deuxième nombre"
                    placeholderTextColor="#aaa"
                    keyboardType="numeric"
                    value={num2}
                    onChangeText={setNum2}
                />

                <View style={styles.buttonRow}>
                    {['+', '-', '*', '/'].map((op) => (
                        <TouchableOpacity key={op} style={styles.button} onPress={() => calculate(op)}>
                            <Text style={styles.buttonText}>{op}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <Text style={styles.resultText}>{result}</Text>
            </SafeAreaView>
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#1a1a1a', padding: 20 },
    titleText: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', color: 'white', fontFamily: 'Cochin' },
    input: { height: 50, borderColor: 'white', borderWidth: 1, borderRadius: 8, color: 'white', paddingHorizontal: 15, marginBottom: 10, fontFamily: 'Cochin' },
    buttonRow: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 15 },
    button: { backgroundColor: '#333', padding: 15, borderRadius: 10, minWidth: 60, alignItems: 'center', borderColor: 'white', borderWidth: 1 },
    quickButton: { backgroundColor: '#444', flex: 0.45 },
    buttonText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
    resultText: { fontSize: 20, textAlign: 'center', marginTop: 20, fontWeight: 'bold', color: '#4db8ff' },

    // Nouveaux styles pour le Login
    loginSection: { alignItems: 'center', marginBottom: 20 },
    statusBox: { marginBottom: 10, alignItems: 'center' },
    statusText: { fontSize: 18, fontWeight: 'bold' },
    statusSubText: { fontSize: 16, fontStyle: 'italic' },
    loginButton: { backgroundColor: '#555', padding: 12, borderRadius: 8, width: '100%', alignItems: 'center' },
    separator: { height: 1, backgroundColor: '#444', marginVertical: 20 }
});