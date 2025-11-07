{/* CODE ATTRIBUTION
TITLE: JavaScript Checkbox Form Handling and Array Methods
AUTHOR: W3Schools Online Web Tutorials
DATE ACCESSED: 31 October 2025
VERSION: Example adapted from JavaScript Checkbox and Array reduce() tutorials
AVAILABLE AT: https://www.w3schools.com/jsref/jsref_reduce.asp
*/}
import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Linking,
  ScrollView
} from 'react-native';

export default function Contact() {
  const handleEmailPress = () => {
    Linking.openURL('mailto:info@skilledhands.co.za');
  };

  const handlePhonePress = () => {
    Linking.openURL('tel:+27115557890');
  };

  const handleWebsitePress = () => {
    Linking.openURL('https://www.skilledhands.co.za');
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Contact Us</Text>
      <Text style={styles.subtitle}>Get in touch with us</Text>

      <View style={styles.contactCard}>
        <Ionicons name="mail" size={24} color="#007AFF" />
        <View style={styles.contactInfo}>
          <Text style={styles.contactLabel}>Email</Text>
          <TouchableOpacity onPress={handleEmailPress}>
            <Text style={styles.contactValue}>info@skilledhands.co.za</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.contactCard}>
        <Ionicons name="call" size={24} color="#007AFF" />
        <View style={styles.contactInfo}>
          <Text style={styles.contactLabel}>Phone</Text>
          <TouchableOpacity onPress={handlePhonePress}>
            <Text style={styles.contactValue}>+27 11 555 7890</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.contactCard}>
        <Ionicons name="globe" size={24} color="#007AFF" />
        <View style={styles.contactInfo}>
          <Text style={styles.contactLabel}>Website</Text>
          <TouchableOpacity onPress={handleWebsitePress}>
            <Text style={styles.contactValue}>www.skilledhands.co.za</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.contactCard}>
        <Ionicons name="location" size={24} color="#007AFF" />
        <View style={styles.contactInfo}>
          <Text style={styles.contactLabel}>Address</Text>
          <Text style={styles.contactValue}>
            123 Main Street{'\n'}
            Johannesburg, Gauteng 2000{'\n'}
            South Africa
          </Text>
        </View>
      </View>

      <Text style={styles.hoursTitle}>Business Hours</Text>
      <View style={styles.hoursCard}>
        <Text style={styles.hoursText}>Monday - Friday: 9:00 AM - 6:00 PM</Text>
        <Text style={styles.hoursText}>Saturday: 10:00 AM - 4:00 PM</Text>
        <Text style={styles.hoursText}>Sunday: Closed</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 32,
    color: '#666',
  },
  contactCard: {
    flexDirection: 'row',
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  contactInfo: {
    marginLeft: 16,
    flex: 1,
  },
  contactLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  contactValue: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '500',
  },
  hoursTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 24,
    marginBottom: 12,
    color: '#333',
  },
  hoursCard: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  hoursText: {
    fontSize: 16,
    marginBottom: 8,
    color: '#333',
  },
});