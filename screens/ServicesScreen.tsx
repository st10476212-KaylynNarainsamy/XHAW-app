{/* CODE ATTRIBUTION
TITLE: JavaScript Checkbox Form Handling and Array Methods
AUTHOR: W3Schools Online Web Tutorials
DATE ACCESSED: 31 October 2025
VERSION: Example adapted from JavaScript Checkbox and Array reduce() tutorials
AVAILABLE AT: https://www.w3schools.com/jsref/jsref_reduce.asp
*/}
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

const services = [
  { id: 'cleaning', name: 'Cleaning', icon: 'sparkles', color: '#4CAF50' },
  { id: 'cooking', name: 'Cooking', icon: 'restaurant', color: '#FF5722' },
  { id: 'gardening', name: 'Gardening', icon: 'leaf', color: '#4CAF50' },
  { id: 'home_maintenance', name: 'Home Maintenance', icon: 'build', color: '#FF9800' },
  { id: 'pool_care', name: 'Pool Care', icon: 'water', color: '#2196F3' },
  { id: 'sewing', name: 'Sewing', icon: 'cut', color: '#9C27B0' },
];

export default function ServicesScreen() {
  const navigation = useNavigation();

  const navigateToService = (serviceId: string) => {
    (navigation as any).navigate('ServiceDetail', { service: serviceId });
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Our Services</Text>
        <Text style={styles.subtitle}>
          Choose from our range of professional training programs
        </Text>
      </View>

      <View style={styles.servicesContainer}>
        {services.map(service => (
          <TouchableOpacity
            key={service.id}
            style={[styles.serviceCard, { borderLeftColor: service.color }]}
            onPress={() => navigateToService(service.id)}
          >
            <View style={styles.serviceIconContainer}>
              <Ionicons name={service.icon as any} size={32} color={service.color} />
            </View>
            <View style={styles.serviceInfo}>
              <Text style={styles.serviceName}>{service.name}</Text>
              <Text style={styles.serviceDescription}>
                Professional training course with hands-on experience
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={24} color="#ccc" />
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2025 SkilledHands. All rights reserved.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: 'white',
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  servicesContainer: {
    padding: 16,
  },
  serviceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  serviceIconContainer: {
    marginRight: 16,
  },
  serviceInfo: {
    flex: 1,
  },
  serviceName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 4,
  },
  serviceDescription: {
    fontSize: 14,
    color: '#666',
  },
  footer: {
    backgroundColor: '#2c3e50',
    padding: 20,
    alignItems: 'center',
    marginTop: 20,
  },
  footerText: {
    color: 'white',
    fontSize: 14,
  },
});