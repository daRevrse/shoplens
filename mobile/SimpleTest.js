import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function SimpleTest() {
  return (
    <View style={styles.container}>
      <Text>Simple Test - Si vous voyez ceci, React Native fonctionne!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
});
