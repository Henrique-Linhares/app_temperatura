import { useState } from 'react';
import { StyleSheet, Text, View, Button, TextInput } from 'react-native';

export default function App() {
  const [celsius, setCelsius] = useState('');
  const [resultado, setResultado] = useState('');


  function formula() {
    const inputCelsius = parseFloat(celsius.replace(",", "."));

    var calculo = (inputCelsius * 1.8) + 32;
    setResultado(calculo.toFixed(1));
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Conversor de Temperatura</Text>
      <TextInput 
        style={styles.inputCelsius}
        placeholder="0,0°C"
        value={celsius}
        onChangeText={setCelsius}
        keyboardType="decimal-pad"
      />

      <Button 
        title="Calcular"
        color="#0abdddf1"
        onPress={formula}
      />

      <Text style={styles.exibicao}>Celsius: {celsius}°C</Text>
      <Text style={styles.exibicao}>Farenheint: {resultado}°F</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  title: {
    fontSize: 28,
    fontWeight: 700,
    marginBottom: 40,
  },

  inputCelsius: {
    textAlign: "center",
    fontSize: 18,
    borderBottomWidth: 1,
    marginBottom: 32,
  },

  exibicao: {
    marginTop: 20,
    color: "#c42b33",
    fontWeight: 500,
    fontSize: 15,
  }
});
