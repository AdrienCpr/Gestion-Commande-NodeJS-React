import React, { useEffect, useState } from 'react';
import { Alert, Button, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const API_URL = 'http://192.168.56.1:3001/api/products';

export default function ProductPage() {
    const [products, setProducts] = useState<any[]>([]);
    const [form, setForm] = useState({ name: '', price: '', description: '' });
    const [editingId, setEditingId] = useState<number | null>(null);

    const loadProducts = () => {
        fetch(API_URL)
            .then(res => res.json())
            .then(data => setProducts(data))
            .catch(() => Alert.alert('Erreur', 'Impossible de charger les produits'));
    };

    useEffect(() => { loadProducts(); }, []);

    const submitProduct = () => {
        if (!form.name || !form.price) {
            Alert.alert('Erreur', 'Nom et prix obligatoires');
            return;
        }

        const method = editingId === null ? 'POST' : 'PUT';
        const url = editingId === null ? API_URL : `${API_URL}/${editingId}`;

        fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(form),
        })
            .then(res => res.json())
            .then(data => {
                if (editingId === null) {
                    setProducts(liste => [data, ...liste]);
                } else {
                    setProducts(liste => liste.map(p => (p.id === editingId ? data : p)));
                    setEditingId(null);
                }
                setForm({ name: '', price: '', description: '' });
            })
            .catch(() => Alert.alert('Erreur', 'Erreur lors de l’opération'));
    };

    const supprimerProduct = (id: number) => {
        fetch(`${API_URL}/${id}`, { method: 'DELETE' })
            .then(res => {
                if (res.status === 204 || res.status === 200) {
                    setProducts(liste => liste.filter(p => p.id !== id));
                }
            })
            .catch(() => Alert.alert('Erreur', 'Erreur lors de la suppression'));
    };

    const editProduct = (p: any) => {
        setEditingId(p.id);
        setForm({ name: p.name, price: p.price.toString(), description: p.description });
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Gestion des Produits</Text>
            <TextInput placeholder="Nom du produit" value={form.name} onChangeText={t => setForm({ ...form, name: t })} style={styles.input} />
            <TextInput placeholder="Prix" keyboardType="numeric" value={form.price} onChangeText={t => setForm({ ...form, price: t })} style={styles.input} />
            <TextInput placeholder="Description" value={form.description} onChangeText={t => setForm({ ...form, description: t })} style={styles.input} />

            <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginBottom: 10 }}>
                <Button title="Ajouter" onPress={submitProduct} disabled={editingId !== null} />
                <Button title="Modifier" onPress={submitProduct} disabled={editingId === null} />
            </View>

            <FlatList
                data={products}
                keyExtractor={item => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Text style={styles.name}>{item.name}</Text>
                        <Text>Prix: {item.price} €</Text>
                        <Text>Description: {item.description}</Text>
                        <View style={styles.buttonsRow}>
                            <TouchableOpacity onPress={() => editProduct(item)}><Text style={styles.edit}>Modifier</Text></TouchableOpacity>
                            <TouchableOpacity onPress={() => supprimerProduct(item.id)}><Text style={styles.delete}>Supprimer</Text></TouchableOpacity>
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