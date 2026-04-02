import React, { useEffect, useState } from 'react';
import { Alert, Button, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const API_URL = 'http://192.168.56.1:3001/api/purchases';

export default function PurchasePage() {
    const [purchases, setPurchases] = useState<any[]>([]);
    const [form, setForm] = useState({ product_id: '', quantity: '', purchase_price: '', date: '2026-04-02' });

    const loadPurchases = () => {
        fetch(API_URL).then(res => res.json()).then(data => setPurchases(data));
    };

    useEffect(() => { loadPurchases(); }, []);

    const submitPurchase = () => {
        fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                product_id: parseInt(form.product_id),
                quantity: parseInt(form.quantity),
                purchase_price: parseFloat(form.purchase_price),
                date: form.date
            }),
        }).then(() => {
            loadPurchases();
            setForm({ product_id: '', quantity: '', purchase_price: '', date: '2026-04-02' });
        });
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Historique des Achats</Text>
            <TextInput placeholder="ID Produit" keyboardType="numeric" value={form.product_id} onChangeText={t => setForm({ ...form, product_id: t })} style={styles.input} />
            <TextInput placeholder="Quantité" keyboardType="numeric" value={form.quantity} onChangeText={t => setForm({ ...form, quantity: t })} style={styles.input} />
            <TextInput placeholder="Prix d'achat" keyboardType="numeric" value={form.purchase_price} onChangeText={t => setForm({ ...form, purchase_price: t })} style={styles.input} />

            <Button title="Enregistrer l'achat" onPress={submitPurchase} />

            <FlatList
                data={purchases}
                keyExtractor={item => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Text style={styles.name}>Achat #{item.id}</Text>
                        <Text>Produit: {item.product?.name || `ID ${item.product_id}`}</Text>
                        <Text>Qté: {item.quantity} | Prix: {item.purchase_price} €</Text>
                        <Text>Date: {item.date}</Text>
                        <TouchableOpacity onPress={() => { fetch(`${API_URL}/${item.id}`, { method: 'DELETE' }).then(loadPurchases); }}>
                            <Text style={[styles.delete, { textAlign: 'right' }]}>Supprimer</Text>
                        </TouchableOpacity>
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
    delete: { color: 'red' },
});