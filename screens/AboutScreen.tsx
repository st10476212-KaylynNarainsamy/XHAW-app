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
  StyleSheet
} from 'react-native';

export default function AboutScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>About SkilledHands</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.paragraph}>
          <Text style={styles.bold}>SkilledHands</Text> is an initiative by <Text style={styles.italic}>Empowering the Nation</Text> — a Johannesburg-based non-profit organisation dedicated to providing affordable, high-quality skills training to domestic workers, gardeners, and entry-level professionals across South Africa. Our goal is simple: <Text style={styles.bold}>to empower individuals with practical knowledge that opens doors to better employment opportunities and self-sufficiency.</Text>
        </Text>

        <Text style={styles.sectionTitle}>Our Mission</Text>
        <Text style={styles.paragraph}>
          Our mission is to uplift communities through practical education. We believe that every person deserves the chance to grow, learn, and gain skills that improve their quality of life. SkilledHands provides a digital bridge between training opportunities and learners — through an easy-to-use website and mobile app that make course information, quotations, and registration accessible to everyone.
        </Text>

        <Text style={styles.sectionTitle}>What We Do</Text>
        <View style={styles.listContainer}>
          <Text style={styles.listItem}>• Offer short, affordable home and garden skills courses tailored to local needs.</Text>
          <Text style={styles.listItem}>• Provide hands-on practical training with professional instructors and safe learning spaces.</Text>
          <Text style={styles.listItem}>• Enable digital access to course details, quotes, and registration through our online platform.</Text>
          <Text style={styles.listItem}>• Encourage inclusive participation by offering multi-language support and mobile-friendly designs.</Text>
          <Text style={styles.listItem}>• Partner with local communities and employers to promote job placement after training completion.</Text>
        </View>

        <Text style={styles.sectionTitle}>Our Values</Text>
        <Text style={styles.paragraph}>
          SkilledHands is built on five key principles that guide everything we do:
        </Text>
        <View style={styles.listContainer}>
          <Text style={styles.listItem}><Text style={styles.bold}>Empowerment:</Text> Helping individuals gain independence and confidence through skills.</Text>
          <Text style={styles.listItem}><Text style={styles.bold}>Accessibility:</Text> Keeping our courses simple, affordable, and easy to access from any device.</Text>
          <Text style={styles.listItem}><Text style={styles.bold}>Integrity:</Text> Building trust through transparent pricing and professional service.</Text>
          <Text style={styles.listItem}><Text style={styles.bold}>Inclusivity:</Text> Welcoming learners from all backgrounds and offering multi-language options.</Text>
          <Text style={styles.listItem}><Text style={styles.bold}>Growth:</Text> Encouraging personal and professional development through continuous learning.</Text>
        </View>

        <Text style={styles.sectionTitle}>Our Vision for the Future</Text>
        <Text style={styles.paragraph}>
          We envision a future where every South African has access to practical education that improves livelihoods and strengthens families. With continued support and innovation, SkilledHands aims to expand to more cities, offer digital certifications, and connect skilled graduates with local employers who need their expertise.
        </Text>

        <Text style={styles.sectionTitle}>Meet Our Team</Text>
        <Text style={styles.paragraph}>
          The SkilledHands team consists of passionate students and professionals who believe in technology-driven community development. Our design and development team created this platform to combine technology and social upliftment — bringing opportunities directly to the people who need them most.
        </Text>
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
  },
  content: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginTop: 24,
    marginBottom: 12,
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 24,
    color: '#34495e',
    marginBottom: 16,
  },
  bold: {
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  italic: {
    fontStyle: 'italic',
    color: '#7f8c8d',
  },
  listContainer: {
    marginBottom: 16,
  },
  listItem: {
    fontSize: 16,
    lineHeight: 22,
    color: '#34495e',
    marginBottom: 8,
    paddingLeft: 4,
  },
  footer: {
    backgroundColor: '#2c3e50',
    padding: 20,
    alignItems: 'center',
    marginTop: 24,
  },
  footerText: {
    color: 'white',
    fontSize: 14,
  },
});