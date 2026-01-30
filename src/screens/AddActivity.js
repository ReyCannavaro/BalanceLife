import React, { useState, useContext } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { ActivityContext } from '../context/ActivityContext';

const AddActivity = ({ navigation }) => {
  const { addActivity } = useContext(ActivityContext);
  const [name, setName] = useState('');
  const [duration, setDuration] = useState('');
  const [category, setCategory] = useState('Belajar', 'Bekerja', 'Olahraga');

  const handleSubmit = () => {
    if (!name || !duration) {
      Alert.alert("Error", "Mohon isi nama aktivitas dan durasi!");
      return;
    }

    addActivity({
      activityName: name,
      duration: duration,
      category: category,
      timestamp: new Date().toISOString(),
    });

    Alert.alert("Berhasil", "Aktivitas telah dicatat!");
    setName('');
    setDuration('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Catat Aktivitas Baru</Text>

      <TextInput
        style={styles.input}
        placeholder="Nama Aktivitas (Contoh: Belajar Coding)"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Durasi (Menit)"
        value={duration}
        keyboardType="numeric"
        onChangeText={setDuration}
      />

      <Text style={styles.label}>Pilih Kategori:</Text>
      <View style={styles.categoryContainer}>
        {['Belajar', 'Bekerja', 'Olahraga', 'Istirahat'].map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[styles.catButton, category === cat && styles.catActive]}
            onPress={() => setCategory(cat)}
          >
            <Text style={[styles.catText, category === cat && styles.catTextActive]}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.saveButton} onPress={handleSubmit}>
        <Text style={styles.saveButtonText}>Simpan Aktivitas</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff', paddingTop: 60 },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 15, borderRadius: 8, marginBottom: 15 },
  label: { fontSize: 16, marginBottom: 10, fontWeight: '600' },
  categoryContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 25 },
  catButton: { padding: 10, borderWidth: 1, borderColor: '#4CAF50', borderRadius: 20 },
  catActive: { backgroundColor: '#4CAF50' },
  catText: { color: '#4CAF50' },
  catTextActive: { color: '#fff' },
  saveButton: { backgroundColor: '#4CAF50', padding: 18, borderRadius: 8, alignItems: 'center' },
  saveButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' }
});

export default AddActivity;