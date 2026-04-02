import React, { useEffect, useState } from 'react';
import { Alert, Button, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const API_URL = 'http://192.168.56.1:3001/api/orders';

export default function OrderPage() {
    const [orders, setOrders] = useState<any[]>([]);
    const [form, setForm] = useState({ client_id: '', total: '', date: '2026-04-02' });
    const [editingId, setEditingId] = useState<number | null>(null);

    const loadOrders = () => {
        fetch(API_URL).then(res => res.json()).then(data => setOrders(data));
    };

    useEffect(() => { loadOrders(); }, []);

    const submitOrder = () => {
        fetch(editingId === null ? API_URL : `${API_URL}/${editingId}`, {
            method: editingId === null ? 'POST' : 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...form, client_id: parseInt(form.client_id), total: parseFloat(form.total) }),
        }).then(() => {
            loadOrders();
            setForm({ client_id: '', total: '', date: '2026-04-02' });
            setEditingId(null);
        });
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Gestion des Commandes</Text>
            <TextInput placeholder="ID Client" keyboardType="numeric" value={form.client_id} onChangeText={t => setForm({ ...form, client_id: t })} style={styles.input} />
            <TextInput placeholder="Total Commande" keyboardType="numeric" value={form.total} onChangeText={t => setForm({ ...form, total: t })} style={styles.input} />
            <TextInput placeholder="Date (YYYY-MM-DD)" value={form.date} onChangeText={t => setForm({ ...form, date: t })} style={styles.input} />

            <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginBottom: 10 }}>
                <Button title="Créer" onPress={submitOrder} disabled={editingId !== null} />
                <Button title="Modifier" onPress={submitOrder} disabled={editingId === null} />
            </View>

            <FlatList
                data={orders}
                keyExtractor={item => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Text style={styles.name}>Commande #{item.id}</Text>
                        <Text>Client: {item.client?.name || `ID ${item.client_id}`}</Text>
                        <Text>Total: {item.total} € | Date: {item.date}</Text>
                        <View style={styles.buttonsRow}>
                            <TouchableOpacity onPress={() => { setEditingId(item.id); setForm({ client_id: item.client_id.toString(), total: item.total.toString(), date: item.date }); }}><Text style={styles.edit}>Modifier</Text></TouchableOpacity>
                            <TouchableOpacity onPress={() => { fetch(`${API_URL}/${item.id}`, { method: 'DELETE' }).then(loadOrders); }}><Text style={styles.delete}>Supprimer</Text></TouchableOpacity>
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