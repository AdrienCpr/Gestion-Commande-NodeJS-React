import React, { useEffect, useState } from 'react';
import { Alert, Button, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const API_URL = 'http://192.168.56.1:3001/api/clients';

export default function ClientPage() {
    const [clients, setClients] = useState<any[]>([]);
    const [form, setForm] = useState({ name: '', email: '', phone: '' });
    const [editingId, setEditingId] = useState<number | null>(null);

    const loadClients = () => {
        fetch(API_URL).then(res => res.json()).then(data => setClients(data)).catch(() => Alert.alert('Erreur', 'Impossible de charger les clients'));
    };

    useEffect(() => { loadClients(); }, []);

    const submitClient = () => {
        if (!form.name || !form.email) { Alert.alert('Erreur', 'Nom et Email obligatoires'); return; }
        const method = editingId === null ? 'POST' : 'PUT';
        const url = editingId === null ? API_URL : `${API_URL}/${editingId}`;

        fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(form),
        }).then(res => res.json()).then(data => {
            if (editingId === null) setClients(liste => [data, ...liste]);
            else { setClients(liste => liste.map(c => (c.id === editingId ? data : c))); setEditingId(null); }
            setForm({ name: '', email: '', phone: '' });
        }).catch(() => Alert.alert('Erreur', 'Erreur serveur'));
    };

    const supprimerClient = (id: number) => {
        fetch(`${API_URL}/${id}`, { method: 'DELETE' }).then(() => setClients(liste => liste.filter(c => c.id !== id)));
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Gestion des Clients</Text>
            <TextInput placeholder="Nom complet" value={form.name} onChangeText={t => setForm({ ...form, name: t })} style={styles.input} />
            <TextInput placeholder="Email" value={form.email} onChangeText={t => setForm({ ...form, email: t })} style={styles.input} />
            <TextInput placeholder="Téléphone" value={form.phone} onChangeText={t => setForm({ ...form, phone: t })} style={styles.input} />

            <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginBottom: 10 }}>
                <Button title="Ajouter" onPress={submitClient} disabled={editingId !== null} />
                <Button title="Modifier" onPress={submitClient} disabled={editingId === null} />
            </View>

            <FlatList
                data={clients}
                keyExtractor={item => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Text style={styles.name}>{item.name}</Text>
                        <Text>Email: {item.email}</Text>
                        <Text>Phone: {item.phone}</Text>
                        <View style={styles.buttonsRow}>
                            <TouchableOpacity onPress={() => { setEditingId(item.id); setForm({ name: item.name, email: item.email, phone: item.phone }); }}>
                                <Text style={styles.edit}>Modifier</Text>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => supprimerClient(item.id)}><Text style={styles.delete}>Supprimer</Text></TouchableOpacity>
                        </View>
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { padding: 15, flex: 1, backgroundColor: '#FFF' },
    title: { fontSize: 20, textAlign: 'center', marginBottom: 15, fontWeight: 'bold' },
    input: { borderWidth: 1, borderColor: '#ccc', padding: 8, marginBottom: 8, borderRadius: 4 },
    card: { backgroundColor: '#eee', padding: 10, marginVertical: 5, borderRadius: 6 },
    name: { fontWeight: 'bold', fontSize: 16 },
    buttonsRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 5 },
    edit: { color: 'blue' },
    delete: { color: 'red' },
});