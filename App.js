import React from 'react';
import { View, StyleSheet } from 'react-native';
import BiriyaniMenu from './pages/BiriyaniMenu';

export default function App() { 
  return (
    <View style={styles.container}>
      <BiriyaniMenu/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
   
  },
});
