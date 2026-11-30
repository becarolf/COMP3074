import { useState } from 'react';
import { Pressable, ScrollView, StatusBar, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

function App() {
  // keep track of the values entered in each field
  const [hoursInput, setHoursInput] = useState('');
  const [hourlyRateInput, setHourlyRateInput] = useState('');
  const [taxRateInput, setTaxRateInput] = useState('');

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" />
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.title}>Pay Calculator</Text>
          <View style={styles.field}>
            <Text style={styles.label}>Hours worked</Text>
            <TextInput style={styles.input} value={hoursInput} onChangeText={setHoursInput} keyboardType="decimal-pad" accessibilityLabel="Hours worked" />
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Hourly rate ($)</Text>
            <TextInput style={styles.input} value={hourlyRateInput} onChangeText={setHourlyRateInput} keyboardType="decimal-pad" accessibilityLabel="Hourly rate" />
          </View>
          <View style={styles.field}>
            <Text style={styles.label}>Tax rate (%)</Text>
            <TextInput style={styles.input} value={taxRateInput} onChangeText={setTaxRateInput} keyboardType="decimal-pad" accessibilityLabel="Tax rate" />
            <Text style={styles.taxInstruction}>Enter 20 for 20%</Text>
          </View>
          <Pressable style={styles.button} accessibilityRole="button">
            <Text style={styles.buttonText}>Calculate</Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3EEFA',
  },
  content: {
    padding: 24,
    gap: 16,
  },
  title: {
    color: '#2F1365',
    fontSize: 28,
    fontWeight: '500',
  },
  field: {
    gap: 6,
  },
  label: {
    color: '#2F1365',
    fontSize: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#6750A4',
    borderRadius: 4,
    color: '#2F1365',
    fontSize: 16,
    paddingHorizontal: 12,
    minHeight: 56,
  },
  taxInstruction: {
    color: '#2F1365',
    fontSize: 12,
  },
  button: {
    alignSelf: 'flex-start',
    backgroundColor: '#6750A4',
    borderRadius: 24,
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
});

export default App;
