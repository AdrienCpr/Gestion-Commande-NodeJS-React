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

// ============================
// URL de ton API
// Remplace par l'adresse IP de ton ordinateur si nécessaire
// ============================
const API_URL = 'http://192.168.56.1:3001/api/etudiants';

export default function EtudiantPage() {

    // ============================
    // 1. Liste des étudiants
    // useState pour stocker les étudiants récupérés depuis l'API
    // Ici, on utilise 'any[]'
    // ============================
    // any[] → indique que c’est un tableau ([]) et qu’il peut contenir n’importe quel type d’objet.
    const [etudiants, setEtudiants] = useState<any[]>([]);

    // ============================
    // 2. Formulaire pour Ajouter / Modifier
    // form contient les valeurs saisies dans les champs
    // ============================
    const [form, setForm] = useState({
        nom: '',
        prenom: '',
        adresse: '',
        dob: '',
        phone: '',
    });

    // ============================
    // 3. Mode modification
    // editingId = null → mode ajout
    // editingId = number → mode modification pour l'étudiant avec cet ID
    // ============================
    const [editingId, setEditingId] = useState<number | null>(null);

    // ============================
    // 4. Charger les étudiants depuis l'API
    // ============================
    const loadEtudiants = () => {
        fetch(API_URL)
            .then(res => res.json())
            .then(data => setEtudiants(data)) // Met à jour la liste localement
            .catch(() => Alert.alert('Erreur', 'Impossible de charger les étudiants'));
    };

    // useEffect s'exécute une seule fois au chargement du composant
    useEffect(() => {
        loadEtudiants();
    }, []);

    // ============================
    // 5. Ajouter ou Modifier un étudiant
    // ============================
    const submitEtudiant = () => {
        // Vérifier les champs obligatoires
        if (!form.nom || !form.prenom) {
            Alert.alert('Erreur', 'Nom et prénom obligatoires');
            return;
        }

        if (editingId === null) {
            // ============================
            // Mode AJOUT
            // ============================
            fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
                //JSON.stringify() transforme l’objet JavaScript en texte JSON, parce que le serveur reçoit toujours du texte dans le body.
            })
                .then(res => res.json())
                .then(newEtudiant => {
                    // Ajouter l'étudiant nouvellement créé au début de la liste
                    setEtudiants(liste => [newEtudiant, ...liste]);
                    //...liste → le reste des étudiants déjà présents
                    // Réinitialiser le formulaire
                    setForm({ nom: '', prenom: '', adresse: '', dob: '', phone: '' });
                })
                .catch(() => Alert.alert('Erreur', 'Erreur lors de l’ajout'));
        } else {
            // ============================
            // Mode MODIFICATION
            // ============================
            fetch(`${API_URL}/${editingId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            })
                .then(res => res.json())
                .then(updated => {
                    // Mettre à jour la liste localement
                    setEtudiants(liste =>
                        liste.map(e => (e.id === editingId ? updated : e))
                    );
                    // Réinitialiser le formulaire et sortir du mode édition
                    setForm({ nom: '', prenom: '', adresse: '', dob: '', phone: '' });
                    setEditingId(null);
                })
                .catch(() => Alert.alert('Erreur', 'Erreur lors de la modification'));
        }
    };

    // ============================
    // 6. Supprimer un étudiant
    // ============================
    const supprimerEtudiant = (id: number) => {
        fetch(`${API_URL}/${id}`, { method: 'DELETE' })
            .then(res => {
                if (res.status === 204 || res.status === 200) {
                    // Supprimer l'étudiant de la liste localement
                    setEtudiants(liste => liste.filter(e => e.id !== id));
                } else {
                    Alert.alert('Erreur', `Impossible de supprimer (status ${res.status})`);
                }
            })
            .catch(() => Alert.alert('Erreur', 'Erreur lors de la suppression'));
    };

    // ============================
    // 7. Préparer le formulaire pour modification
    // Remplit le formulaire avec les données de l'étudiant sélectionné
    // ============================
    const editEtudiant = (e: any) => {
        setEditingId(e.id); // passe en mode modification
        setForm({
            nom: e.nom,
            prenom: e.prenom,
            adresse: e.adresse,
            dob: e.dob,
            phone: e.phone,
        });
    };

    // ============================
    // 8. Rendu du composant
    // ============================
    return (
        <View style={styles.container}>
            {/* Titre */}
            <Text style={styles.title}>Gestion des étudiants</Text>

            {/* Formulaire */}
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
            <TextInput
                placeholder="Téléphone"
                value={form.phone}
                onChangeText={t => setForm({ ...form, phone: t })}
                style={styles.input}
            />

            {/* Boutons Ajouter / Modifier */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginBottom: 10 }}>
                <Button
                    title="Ajouter"
                    onPress={submitEtudiant}
                    disabled={editingId !== null} // désactivé si en mode modification
                />
                <Button
                    title="Modifier"
                    onPress={submitEtudiant}
                    disabled={editingId === null} // désactivé si en mode ajout
                />
            </View>

            {/* Liste des étudiants */}
            <FlatList
                data={etudiants}
                keyExtractor={item => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Text style={styles.name}>{item.nom} {item.prenom}</Text>
                        <Text>Adresse: {item.adresse}</Text>
                        <Text>Naissance: {item.dob}</Text>
                        <Text>Téléphone: {item.phone}</Text>

                        {/* Boutons Modifier / Supprimer pour chaque étudiant */}
                        <View style={styles.buttonsRow}>
                            <TouchableOpacity onPress={() => editEtudiant(item)}>
                                <Text style={styles.edit}>Modifier</Text>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => supprimerEtudiant(item.id)}>
                                <Text style={styles.delete}>Supprimer</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
            />
        </View>
    );
}
// ============================
// 9. Styles du composant
// ============================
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
