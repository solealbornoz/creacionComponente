import React, { useState } from 'react';
import { Platform, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      {Platform.OS === 'android' && (
        <StatusBar barStyle="dark-content" backgroundColor="#f9b6c4" />
      )}
      {/* Botones superiores */}
      <View style={styles.topRow}>
        <TouchableOpacity
          style={[styles.button, styles.resetButton]}
          onPress={() => setCount(0)}
        >
          <Text style={styles.buttonText}>RESET</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, styles.valeButton]}
          onPress={() => setCount(10)}
        >
          <Text style={styles.buttonText}>Vale 10</Text>
        </TouchableOpacity>
      </View>
      {/* Contador central */}
      <View style={styles.counterContainer}>
        <Text style={styles.counterText}>{count}</Text>
      </View>
      {/* Botones inferiores */}
      <View style={styles.bottomRow}>
        <TouchableOpacity
          style={[styles.button, styles.plusButton]}
          onPress={() => setCount(count + 1)}
        >
          <Text style={styles.buttonText}>+1</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, styles.minusButton]}
          onPress={() => setCount(count - 1)}
        >
          <Text style={styles.buttonText}>-1</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const BUTTON_WIDTH = 120;
const BUTTON_HEIGHT = 50;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9b6c4',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 40,
    paddingBottom: 40,
  },
  topRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 10,
  },
  bottomRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  button: {
    width: BUTTON_WIDTH,
    height: BUTTON_HEIGHT,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 20,
  },
  resetButton: {
    backgroundColor: '#0033ff',
  },
  valeButton: {
    backgroundColor: '#158a1a',
  },
  plusButton: {
    backgroundColor: '#ff2222',
  },
  minusButton: {
    backgroundColor: '#ffe600',
  },
  counterContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  counterText: {
    fontSize: 80,
    color: '#fff',
    fontWeight: 'bold',
  },
});
