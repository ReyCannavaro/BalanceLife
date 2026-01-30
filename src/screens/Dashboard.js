import React, { useContext } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { ActivityContext } from '../context/ActivityContext';

const Dashboard = () => {
  const { activities, deleteActivity } = useContext(ActivityContext);

  const totalDuration = activities.reduce((sum, item) => sum + parseInt(item.duration || 0), 0);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Dashboard BalanceLife</Text>
      
      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>Total Durasi Aktivitas</Text>
        <Text style={styles.durationText}>{totalDuration} Menit</Text>
      </View>

      <Text style={styles.sectionTitle}>Aktivitas Hari Ini</Text>
      <FlatList
        data={activities}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.activityItem}>
            <View>
              <Text style={styles.activityName}>{item.activityName}</Text>
              <Text style={styles.categoryText}>{item.category} • {item.duration} Menit</Text>
            </View>
            <TouchableOpacity onPress={() => deleteActivity(item.id)}>
              <Text style={styles.deleteBtn}>Hapus</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Belum ada aktivitas tercatat.</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff', paddingTop: 60 },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  summaryCard: { backgroundColor: '#4CAF50', padding: 20, borderRadius: 12, marginBottom: 25 },
  summaryTitle: { color: '#fff', fontSize: 16 },
  durationText: { color: '#fff', fontSize: 32, fontWeight: 'bold' },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  activityItem: { 
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    padding: 15, backgroundColor: '#f9f9f9', borderRadius: 8, marginBottom: 10 
  },
  activityName: { fontSize: 16, fontWeight: '600' },
  categoryText: { color: '#666', fontSize: 14 },
  deleteBtn: { color: '#FF5252', fontWeight: 'bold' },
  empty: { textAlign: 'center', marginTop: 20, color: '#999' }
});

export default Dashboard;