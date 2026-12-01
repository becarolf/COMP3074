import { useState } from 'react';
import { Pressable, ScrollView, StatusBar, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

const Drawer = createDrawerNavigator();

export function PayCalculatorScreen() {
  // keep track of the values entered in each field
  const [hoursInput, setHoursInput] = useState('');
  const [hourlyRateInput, setHourlyRateInput] = useState('');
  const [taxRateInput, setTaxRateInput] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [result, setResult] = useState(null);

  function clearCalculator() {
    setHoursInput('');
    setHourlyRateInput('');
    setTaxRateInput('');
    setErrorMessage('');
    setResult(null);
  }

  function calculatePay() {
    // check the fields before converting them to numbers
    const inputs = [hoursInput, hourlyRateInput, taxRateInput];
    const validNumber = /^\d+(\.\d+)?$|^\.\d+$/;
    if (inputs.some(input => !validNumber.test(input.trim()))) {
      setErrorMessage('Enter valid, non-negative numbers in all fields.');
      setResult(null);
      return;
    }

    const hours = Number(hoursInput);
    const hourlyRate = Number(hourlyRateInput);
    const taxRate = Number(taxRateInput);

    if (![hours, hourlyRate, taxRate].every(Number.isFinite) || taxRate > 100) {
      setErrorMessage('Enter valid numbers. Tax must be between 0 and 100.');
      setResult(null);
      return;
    }

    // hours over 40 are paid at 1.5 times the hourly rate
    const pay = Math.min(hours, 40) * hourlyRate;
    const overtimePay = Math.max(hours - 40, 0) * hourlyRate * 1.5;
    const totalPay = pay + overtimePay;
    const tax = pay * (taxRate / 100);

    if (![pay, overtimePay, totalPay, tax].every(Number.isFinite)) {
      setErrorMessage('The numbers are too large. Please enter smaller values.');
      setResult(null);
      return;
    }

    setErrorMessage('');
    setResult({ pay, overtimePay, totalPay, tax });
  }

  return (
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.title}>React Native Pay Calculator</Text>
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
          <View style={styles.buttonRow}>
            <Pressable style={styles.button} accessibilityRole="button" onPress={calculatePay}>
              <Text style={styles.buttonText}>Calculate</Text>
            </Pressable>
            <Pressable style={styles.button} accessibilityRole="button" onPress={clearCalculator}>
              <Text style={styles.buttonText}>Clear</Text>
            </Pressable>
          </View>
          {errorMessage !== '' && <Text style={styles.error}>{errorMessage}</Text>}
          {result !== null && (
            <View style={styles.results}>
              <Text style={styles.resultText}>Pay: ${result.pay.toFixed(2)}</Text>
              <Text style={styles.resultText}>Overtime pay: ${result.overtimePay.toFixed(2)}</Text>
              <Text style={styles.resultText}>Total pay: ${result.totalPay.toFixed(2)}</Text>
              <Text style={styles.resultText}>Tax: ${result.tax.toFixed(2)}</Text>
            </View>
          )}
        </ScrollView>
      </View>
  );
}

export function AboutScreen({ navigation }) {
  return (
    <View style={[styles.container, styles.content]}>
      <Text style={styles.title}>COMP3074 - Assignment 2</Text>
      <Text style={styles.resultText}>Beatriz Ferreira</Text>
      <Text style={styles.resultText}>Student ID: 101176410</Text>
      <Pressable style={styles.button} accessibilityRole="button" onPress={() => navigation.navigate('Pay Calculator')}>
        <Text style={styles.buttonText}>Back to calculator</Text>
      </Pressable>
    </View>
  );
}

function App() {
  return (
    <GestureHandlerRootView style={styles.container}>
      <SafeAreaProvider>
        <StatusBar barStyle="dark-content" />
        <NavigationContainer>
          <Drawer.Navigator screenOptions={{
            headerStyle: { backgroundColor: '#6750A4' },
            headerTintColor: '#FFFFFF',
            drawerActiveTintColor: '#2F1365',
          }}>
            <Drawer.Screen name="Pay Calculator" component={PayCalculatorScreen} />
            <Drawer.Screen name="About" component={AboutScreen} />
          </Drawer.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </GestureHandlerRootView>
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
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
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
  error: {
    color: '#B3261E',
    fontSize: 14,
  },
  results: {
    gap: 8,
  },
  resultText: {
    color: '#2F1365',
    fontSize: 16,
  },
});

export default App;
