/**
 * Fichier de test minimal pour identifier le problème
 */

import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

export default function TestApp() {
  const [text, setText] = React.useState('');

  return (
    <View style={styles.container}>
      <Text>Test App</Text>
      <TextInput
        style={styles.input}
        value={text}
        onChangeText={setText}
        placeholder="Test"
        secureTextEntry={true}
        editable={true}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginTop: 10,
  },
});
