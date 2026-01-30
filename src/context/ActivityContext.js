import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const ActivityContext = createContext();

export const ActivityProvider = ({ children }) => {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    loadActivities();
  }, []);

  const loadActivities = async () => {
    try {
      const storedData = await AsyncStorage.getItem('@balance_life_data');
      if (storedData) setActivities(JSON.parse(storedData));
    } catch (e) {
      console.error("Gagal load data", e);
    }
  };

  const addActivity = async (newActivity) => {
    try {
      const updatedActivities = [...activities, { ...newActivity, id: Date.now().toString() }];
      setActivities(updatedActivities);
      await AsyncStorage.setItem('@balance_life_data', JSON.stringify(updatedActivities));
    } catch (e) {
      console.error("Gagal simpan aktivitas", e);
    }
  };

  const deleteActivity = async (id) => {
    const filtered = activities.filter(item => item.id !== id);
    setActivities(filtered);
    await AsyncStorage.setItem('@balance_life_data', JSON.stringify(filtered));
  };

  return (
    <ActivityContext.Provider value={{ activities, addActivity, deleteActivity }}>
      {children}
    </ActivityContext.Provider>
  );
};