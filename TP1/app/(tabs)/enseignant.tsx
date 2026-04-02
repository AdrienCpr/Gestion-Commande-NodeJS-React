import React, { useEffect, useState } from 'react';
import {
    Alert,
    Button,
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

const API_URL = 'http://192.168.56.1:3001/api/enseignants';

export default function EnseignantPage() {
    const [enseignants, setEnseignants] = useState<any[]>([]);
    const [form, setForm] = useState({
        nom: '',
        prenom: '',
        phone: '',
        adresse: '',
        dob: '',
    });

    const [editingId, setEditingId] = useState<number | null>(null);

    const loadEnseignants = () => {
        fetch(API_URL)
            .then(res => res.json())
            .then(data => setEnseignants(data))
            .catch(() => Alert.alert('Erreur', 'Impossible de charger les enseignants'));
    };

    useEffect(() => {
        loadEnseignants();
    }, []);

    const submitEnseignant = () => {
        if (!form.nom || !form.prenom) {
            Alert.alert('Erreur', 'Nom et prénom obligatoires');
            return;
        }

        if (editingId === null) {
            fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            })
                .then(res => res.json())
                .then(newItem => {
                    setEnseignants(liste => [newItem, ...liste]);
                    setForm({ nom: '', prenom: '', phone: '', adresse: '', dob: '' });
                })
                .catch(() => Alert.alert('Erreur', 'Erreur lors de l’ajout'));
        } else {
            fetch(`${API_URL}/${editingId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            })
                .then(res => res.json())
                .then(updated => {
                    setEnseignants(liste =>
                        liste.map(e => (e.id === editingId ? updated : e))
                    );
                    setForm({ nom: '', prenom: '', phone: '', adresse: '', dob: '' });
                    setEditingId(null);
                })
                .catch(() => Alert.alert('Erreur', 'Erreur lors de la modification'));
        }
    };

    const supprimerEnseignant = (id: number) => {
        fetch(`${API_URL}/${id}`, { method: 'DELETE' })
            .then(res => {
                if (res.status === 204 || res.status === 200) {
                    setEnseignants(liste => liste.filter(e => e.id !== id));
                } else {
                    Alert.alert('Erreur', `Impossible de supprimer`);
                }
            })
            .catch(() => Alert.alert('Erreur', 'Erreur lors de la suppression'));
    };

    const editEnseignant = (e: any) => {
        setEditingId(e.id);
        setForm({
            nom: e.nom,
            prenom: e.prenom,
            phone: e.phone,
            adresse: e.adresse,
            dob: e.dob,
        });
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Gestion des enseignants</Text>

            <TextInput
                placeholder="Nom"
                value={form.nom}
                onChangeText={t => setForm({ ...form, nom: t })}
                style={styles.input}
            />
            <TextInput
                placeholder="Prénom"
                value={form.prenom}
                onChangeText={t => setForm({ ...form, prenom: t })}
                style={styles.input}
            />
            <TextInput
                placeholder="Téléphone"
                value={form.phone}
                onChangeText={t => setForm({ ...form, phone: t })}
                style={styles.input}
            />
            <TextInput
                placeholder="Adresse"
                value={form.adresse}
                onChangeText={t => setForm({ ...form, adresse: t })}
                style={styles.input}
            />
            <TextInput
                placeholder="Date de naissance (YYYY-MM-DD)"
                value={form.dob}
                onChangeText={t => setForm({ ...form, dob: t })}
                style={styles.input}
            />

            <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginBottom: 10 }}>
                <Button title="Ajouter" onPress={submitEnseignant} disabled={editingId !== null} />
                <Button title="Modifier" onPress={submitEnseignant} disabled={editingId === null} />
            </View>

            <FlatList
                data={enseignants}
                keyExtractor={item => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Text style={styles.name}>{item.nom} {item.prenom}</Text>
                        <Text>Téléphone: {item.phone}</Text>
                        <Text>Adresse: {item.adresse}</Text>
                        <Text>Naissance: {item.dob}</Text>

                        <View style={styles.buttonsRow}>
                            <TouchableOpacity onPress={() => editEnseignant(item)}>
                                <Text style={styles.edit}>Modifier</Text>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => supprimerEnseignant(item.id)}>
                                <Text style={styles.delete}>Supprimer</Text>
                            </TouchableOpacity>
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