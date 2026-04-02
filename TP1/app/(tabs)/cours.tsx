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

const API_URL = 'http://192.168.56.1:3001/api/cours';

export default function CoursPage() {
    const [cours, setCours] = useState<any[]>([]);
    const [form, setForm] = useState({
        nom: '',
        id_enseignant: '',
    });

    const [editingId, setEditingId] = useState<number | null>(null);

    const loadCours = () => {
        fetch(API_URL)
            .then(res => res.json())
            .then(data => setCours(data))
            .catch(() => Alert.alert('Erreur', 'Impossible de charger les cours'));
    };

    useEffect(() => {
        loadCours();
    }, []);

    const submitCours = () => {
        if (!form.nom || !form.id_enseignant) {
            Alert.alert('Erreur', 'Nom et ID Enseignant obligatoires');
            return;
        }

        const payload = {
            nom: form.nom,
            id_enseignant: parseInt(form.id_enseignant, 10)
        };

        if (editingId === null) {
            fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            })
                .then(res => res.json())
                .then(() => {
                    loadCours(); // Recharger pour avoir les infos enseignant via la jointure
                    setForm({ nom: '', id_enseignant: '' });
                })
                .catch(() => Alert.alert('Erreur', 'Erreur lors de l’ajout'));
        } else {
            fetch(`${API_URL}/${editingId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            })
                .then(res => res.json())
                .then(() => {
                    loadCours();
                    setForm({ nom: '', id_enseignant: '' });
                    setEditingId(null);
                })
                .catch(() => Alert.alert('Erreur', 'Erreur lors de la modification'));
        }
    };

    const supprimerCours = (id: number) => {
        fetch(`${API_URL}/${id}`, { method: 'DELETE' })
            .then(res => {
                if (res.status === 204 || res.status === 200) {
                    setCours(liste => liste.filter(c => c.id !== id));
                } else {
                    Alert.alert('Erreur', `Impossible de supprimer`);
                }
            })
            .catch(() => Alert.alert('Erreur', 'Erreur lors de la suppression'));
    };

    const editCours = (c: any) => {
        setEditingId(c.id);
        setForm({
            nom: c.nom,
            id_enseignant: c.id_enseignant.toString(),
        });
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Gestion des cours</Text>

            <TextInput
                placeholder="Nom du cours"
                value={form.nom}
                onChangeText={t => setForm({ ...form, nom: t })}
                style={styles.input}
            />
            <TextInput
                placeholder="ID Enseignant (Nombre)"
                value={form.id_enseignant}
                keyboardType="numeric"
                onChangeText={t => setForm({ ...form, id_enseignant: t })}
                style={styles.input}
            />

            <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginBottom: 10 }}>
                <Button title="Ajouter" onPress={submitCours} disabled={editingId !== null} />
                <Button title="Modifier" onPress={submitCours} disabled={editingId === null} />
            </View>

            <FlatList
                data={cours}
                keyExtractor={item => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Text style={styles.name}>{item.nom}</Text>
                        <Text>Enseignant: {item.enseignant ? `${item.enseignant.nom} ${item.enseignant.prenom}` : item.id_enseignant}</Text>

                        <View style={styles.buttonsRow}>
                            <TouchableOpacity onPress={() => editCours(item)}>
                                <Text style={styles.edit}>Modifier</Text>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => supprimerCours(item.id)}>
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