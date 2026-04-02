import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Count</Text>
      <Text style={styles.count} accessibilityRole="text">
        {count}
      </Text>
      <View style={styles.row}>
        <Pressable
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
          onPress={() => setCount((c) => c - 1)}
          accessibilityRole="button"
          accessibilityLabel="Decrement"
        >
          <Text style={styles.buttonText}>−</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
          onPress={() => setCount(0)}
          accessibilityRole="button"
          accessibilityLabel="Reset"
        >
          <Text style={styles.buttonText}>0</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
          onPress={() => setCount((c) => c + 1)}
          accessibilityRole="button"
          accessibilityLabel="Increment"
        >
          <Text style={styles.buttonText}>+</Text>
        </Pressable>
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f7fb',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  label: {
    fontSize: 18,
    color: '#5c6370',
    marginBottom: 8,
  },
  count: {
    fontSize: 56,
    fontWeight: '700',
    color: '#1a1d26',
    marginBottom: 32,
    fontVariant: ['tabular-nums'],
  },
  row: {
    flexDirection: 'row',
    gap: 16,
  },
  button: {
    minWidth: 72,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    backgroundColor: '#3b6eea',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPressed: {
    opacity: 0.85,
  },
  buttonText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '600',
  },
});
