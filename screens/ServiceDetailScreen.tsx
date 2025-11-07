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
  StyleSheet,
  Linking
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

const serviceData = {
  cleaning: {
    title: 'Professional Cleaning Techniques',
    description: 'This six-week course teaches correct cleaning procedures for homes, offices and guest houses. Includes safety, hygiene, chemical use and time management.',
    duration: '6 weeks',
    cost: 'R850',
    venue: 'Sandton Centre',
    learningOutcomes: [
      'Apply correct cleaning and sanitising methods.',
      'Operate cleaning equipment safely.',
      'Organise tasks efficiently and professionally.'
    ],
    icon: 'sparkles',
    color: '#4CAF50'
  },
  cooking: {
    title: 'Domestic Cooking Essentials',
    description: 'A six-week course teaching nutrition, food hygiene, meal planning, baking and cooking for families. Great for household cooks or catering assistants.',
    duration: '6 weeks',
    cost: 'R950',
    venue: 'Soweto Centre',
    learningOutcomes: [
      'Prepare balanced meals safely.',
      'Understand portion control and meal presentation.',
      'Apply food-safety standards in domestic kitchens.'
    ],
    icon: 'restaurant',
    color: '#FF5722'
  },
  gardening: {
    title: 'Advanced Gardening Techniques',
    description: 'This six-month course covers landscaping, composting, irrigation, soil care and plant maintenance. Learners gain hands-on experience designing and maintaining gardens using sustainable methods.',
    duration: '6 months',
    cost: 'R1800',
    venue: 'Sandton Centre',
    learningOutcomes: [
      'Plan and design small gardens.',
      'Use water-wise and eco-friendly methods.',
      'Identify common garden pests and treatments.'
    ],
    icon: 'leaf',
    color: '#4CAF50'
  },
  home_maintenance: {
    title: 'Home Maintenance & Repairs',
    description: 'This six-month practical course trains learners in basic plumbing, electrical repairs, painting, and safety checks — ideal for domestic staff and small-business contractors.',
    duration: '6 months',
    cost: 'R2400',
    venue: 'Rosebank Centre',
    learningOutcomes: [
      'Perform small plumbing and wiring repairs.',
      'Use tools safely and maintain equipment.',
      'Understand home safety and inspection procedures.'
    ],
    icon: 'build',
    color: '#FF9800'
  },
  pool_care: {
    title: 'Pool Maintenance & Safety',
    description: 'This six-week course covers pool cleaning, filtration systems, water testing and chemical balance. Learners will understand how to maintain pools safely and professionally.',
    duration: '6 weeks',
    cost: 'R900',
    venue: 'Rosebank Centre',
    learningOutcomes: [
      'Test and treat pool water correctly.',
      'Clean filters and pumps safely.',
      'Identify safety hazards and prevent accidents.'
    ],
    icon: 'water',
    color: '#2196F3'
  },
  sewing: {
    title: 'Sewing & Tailoring',
    description: 'This six-month course teaches pattern cutting, garment assembly, machine operation and finishing. Learners gain practical skills to start their own tailoring business or find employment in clothing production.',
    duration: '6 months',
    cost: 'R2200',
    venue: 'Soweto Centre',
    learningOutcomes: [
      'Use sewing machines safely and efficiently.',
      'Design and produce basic garments.',
      'Apply professional stitching and finishing techniques.'
    ],
    icon: 'cut',
    color: '#9C27B0'
  }
};

export default function ServiceDetailScreen() {
  const route = useRoute() as any;
  const navigation = useNavigation();
  const { service } = route.params;

  const serviceInfo = serviceData[service as keyof typeof serviceData];

  if (!serviceInfo) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Service not found</Text>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleEnroll = () => {
    (navigation as any).navigate('Quote', { service: serviceInfo.title });
  };

  const handleContact = () => {
    (navigation as any).navigate('Contact');
  };

  const makePhoneCall = () => {
    Linking.openURL('tel:+27115557890');
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={[styles.header, { backgroundColor: serviceInfo.color }]}>
        <View style={styles.iconContainer}>
          <Ionicons name={serviceInfo.icon as any} size={40} color="white" />
        </View>
        <Text style={styles.serviceTitle}>{serviceInfo.title}</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.description}>{serviceInfo.description}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Course Details</Text>
          <View style={styles.detailsContainer}>
            <DetailItem icon="time-outline" title="Duration" value={serviceInfo.duration} />
            <DetailItem icon="card-outline" title="Cost" value={serviceInfo.cost} />
            <DetailItem icon="location-outline" title="Venue" value={serviceInfo.venue} />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Learning Outcomes</Text>
          <View style={styles.listContainer}>
            {serviceInfo.learningOutcomes.map((outcome, index) => (
              <View key={index} style={styles.listItem}>
                <Ionicons name="checkmark-circle" size={20} color={serviceInfo.color} />
                <Text style={styles.listText}>{outcome}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Action</Text>
          <TouchableOpacity
            style={styles.phoneButton}
            onPress={makePhoneCall}
          >
            <Ionicons name="call" size={20} color="white" />
            <Text style={styles.phoneButtonText}>Call Now: +27 11 555 7890</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.actionsContainer}>
          <TouchableOpacity
            style={[styles.enrollButton, { backgroundColor: serviceInfo.color }]}
            onPress={handleEnroll}
          >
            <Ionicons name="school" size={20} color="white" />
            <Text style={styles.enrollButtonText}>Enroll Now</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.contactButton}
            onPress={handleContact}
          >
            <Ionicons name="chatbubble" size={20} color={serviceInfo.color} />
            <Text style={[styles.contactButtonText, { color: serviceInfo.color }]}>Contact Us</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={20} color="#666" />
          <Text style={styles.backButtonText}>Back to Courses</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2025 SkilledHands. All rights reserved.</Text>
      </View>
    </ScrollView>
  );
}

const DetailItem = ({ icon, title, value }: { icon: string, title: string, value: string }) => (
  <View style={styles.detailItem}>
    <Ionicons name={icon as any} size={24} color="#666" />
    <View style={styles.detailText}>
      <Text style={styles.detailTitle}>{title}</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    padding: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    padding: 16,
    borderRadius: 50,
    marginBottom: 16,
  },
  serviceTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
  content: {
    padding: 20,
  },
  section: {
    marginBottom: 30,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#34495e',
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 16,
  },
  detailsContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  detailText: {
    marginLeft: 12,
    flex: 1,
  },
  detailTitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
  },
  listContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 8,
  },
  listText: {
    fontSize: 16,
    color: '#34495e',
    marginLeft: 12,
    flex: 1,
    lineHeight: 22,
  },
  phoneButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#34C759',
    padding: 16,
    borderRadius: 12,
    gap: 8,
  },
  phoneButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  actionsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  enrollButton: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    gap: 8,
  },
  enrollButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  contactButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    backgroundColor: 'white',
    borderWidth: 2,
    gap: 8,
  },
  contactButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    gap: 8,
  },
  backButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '500',
  },
  errorText: {
    fontSize: 18,
    color: '#666',
    textAlign: 'center',
    marginTop: 50,
    marginBottom: 20,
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