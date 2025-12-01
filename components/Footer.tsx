import React from 'react';
import { StyleSheet, View, Text } from 'react-native';

export default function Footer() {
  return (
    <View style={styles.footerContainer}>
      <Text style={styles.footerHead}>About us</Text>
      <Text style={styles.footerSubHead}>Reid Cameron</Text>
      <Text style={[styles.footerText, { textAlign: 'left' }]}>Ried Cameron is a goofy monkey who likes to use cpp instead of java and is a member of the Elkhorn North Coding Club.</Text>
      <Text style={styles.footerSubHead}>Sai Seelam</Text>
      <Text style={[styles.footerText, { textAlign: 'left' }]}>Sai Seelam is a goofy monkey who likes to use cpp instead of java and is a member of the Elkhorn North Coding Club.</Text>
      <Text style={styles.footerText}>© 2025 Elkhorn North Coding Club</Text>
    </View>
    );
  }
 
const styles = StyleSheet.create({
  footerContainer: {
    backgroundColor: '#333', // Dark background for the footer
    paddingVertical: 15,
    justifyContent: 'center',
    width: '100%',
    // For a fixed footer at the bottom of the screen, you might use position: 'absolute'
    // and bottom: 0, especially if you have a ScrollView in the main content.
    // position: 'absolute', 
    // bottom: 0,
  },
  footerText: {
    color: '#fff', // White text for contrast
    fontSize: 14,
    marginVertical: 2,
    textAlign: 'center',
  },
  footerHead: {
    color: '#fff', // White text for contrast
    fontSize: 25,
    marginVertical: 2,
    textAlign: 'left',
  },
  footerSubHead: {
    color: '#fff', // White text for contrast
    fontSize: 18,
    marginVertical: 2,
    textAlign: 'left',
  },
});