import React, { useContext, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { ActivityContext } from '../context/ActivityContext';
import { getAIAnalysis } from '../services/aiService';
import { BrainCircuit } from 'lucide-react-native';

const AIInsight = () => {
  const { activities } = useContext(ActivityContext);
  const [analysis, setAnalysis] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (activities.length === 0) return;
    setLoading(true);
    const result = await getAIAnalysis(activities);
    setAnalysis(result);
    setLoading(false);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.headerRow}>
        <BrainCircuit color="#4CAF50" size={32} />
        <Text style={styles.header}>Gemini AI Analysis</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Evaluasi Sistem AI:</Text>
        {loading ? (
          <ActivityIndicator size="large" color="#4CAF50" style={{ marginVertical: 20 }} />
        ) : (
          <Text style={styles.recommendationBox}>
            {analysis || "Klik tombol di bawah agar Gemini menganalisis keseimbangan aktivitasmu hari ini!"}
          </Text>
        )}
      </View>

      <TouchableOpacity 
        style={[styles.refreshBtn, { backgroundColor: activities.length === 0 ? '#ccc' : '#4CAF50' }]} 
        onPress={handleAnalyze}
        disabled={activities.length === 0 || loading}
      >
        <Text style={styles.refreshText}>Tanya Gemini AI</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#F5F6FA', paddingTop: 60 },
  headerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20, gap: 10 },
  header: { fontSize: 24, fontWeight: 'bold' },
  card: { backgroundColor: '#fff', padding: 20, borderRadius: 15, elevation: 3 },
  label: { fontSize: 16, fontWeight: 'bold', marginBottom: 10 },
  recommendationBox: { fontSize: 15, color: '#2D3436', lineHeight: 22, fontStyle: 'italic' },
  refreshBtn: { backgroundColor: '#4CAF50', padding: 15, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginTop: 20 },
  refreshText: { color: '#fff', fontWeight: 'bold' }
});

export default AIInsight;