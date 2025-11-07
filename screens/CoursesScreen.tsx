{/* CODE ATTRIBUTION
TITLE: JavaScript Checkbox Form Handling and Array Methods
AUTHOR: W3Schools Online Web Tutorials
DATE ACCESSED: 31 October 2025
VERSION: Example adapted from JavaScript Checkbox and Array reduce() tutorials
AVAILABLE AT: https://www.w3schools.com/jsref/jsref_reduce.asp
*/}
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

type Course = {
  id: string;
  title: string;
  description: string;
  duration: string;
  cost: number;
  category: '6-month' | '6-week';
  serviceId: string;
};

export default function CoursesScreen() {
  const navigation = useNavigation();
  const [selectedCourses, setSelectedCourses] = useState<string[]>([]);
  const [quoteResult, setQuoteResult] = useState('');
  const [error, setError] = useState('');

  const courses: Course[] = [
    {
      id: 'advanced_gardening',
      title: 'Advanced Gardening Techniques',
      description: 'Master soil preparation, landscaping, and sustainable garden maintenance.',
      duration: '6 months',
      cost: 1800,
      category: '6-month',
      serviceId: 'gardening'
    },
    {
      id: 'sewing_tailoring',
      title: 'Sewing & Tailoring',
      description: 'Learn pattern design, garment cutting, and professional sewing skills.',
      duration: '6 months',
      cost: 2200,
      category: '6-month',
      serviceId: 'sewing'
    },
    {
      id: 'home_maintenance',
      title: 'Home Maintenance & Repairs',
      description: 'Train in basic electrical, plumbing, and painting techniques for domestic upkeep.',
      duration: '6 months',
      cost: 2400,
      category: '6-month',
      serviceId: 'home_maintenance'
    },
    {
      id: 'domestic_cooking',
      title: 'Domestic Cooking Essentials',
      description: 'Learn food preparation, hygiene, and meal planning for household kitchens.',
      duration: '6 weeks',
      cost: 950,
      category: '6-week',
      serviceId: 'cooking'
    },
    {
      id: 'professional_cleaning',
      title: 'Professional Cleaning Techniques',
      description: 'Develop safe and efficient cleaning methods for homes, offices, and guesthouses.',
      duration: '6 weeks',
      cost: 850,
      category: '6-week',
      serviceId: 'cleaning'
    },
    {
      id: 'pool_maintenance',
      title: 'Pool Maintenance & Safety',
      description: 'Gain hands-on skills in water testing, filtration, and safe pool maintenance.',
      duration: '6 weeks',
      cost: 900,
      category: '6-week',
      serviceId: 'pool_care'
    }
  ];

  const toggleCourseSelection = (courseId: string) => {
    setSelectedCourses(prev => {
      if (prev.includes(courseId)) {
        return prev.filter(id => id !== courseId);
      } else {
        return [...prev, courseId];
      }
    });
    if (quoteResult) setQuoteResult('');
    if (error) setError('');
  };

  const calculateQuote = () => {
    if (selectedCourses.length === 0) {
      setError('⚠ Please select at least one course.');
      setQuoteResult('');
      return;
    }

    setError('');

    let total = selectedCourses.reduce((sum, courseId) => {
      const course = courses.find(c => c.id === courseId);
      return sum + (course?.cost || 0);
    }, 0);

    let discount = 0;
    if (selectedCourses.length >= 3) {
      discount = total * 0.1;
      total = total - discount;
    }

    if (discount > 0) {
      setQuoteResult(`Total: R${total.toFixed(2)} (10% discount applied: -R${discount.toFixed(2)})`);
    } else {
      setQuoteResult(`Total: R${total.toFixed(2)}`);
    }
  };

  const resetSelection = () => {
    setSelectedCourses([]);
    setQuoteResult('');
    setError('');
  };

  const navigateToServiceDetail = (serviceId: string) => {
    (navigation as any).navigate('ServiceDetail', { service: serviceId });
  };

  const renderCourseCard = (course: Course) => {
    const isSelected = selectedCourses.includes(course.id);

    return (
      <View key={course.id} style={styles.courseCard}>
        <View style={styles.courseHeader}>
          <Text style={styles.courseTitle}>{course.title}</Text>
          <View style={[
            styles.checkbox,
            isSelected && styles.checkboxSelected
          ]}>
            {isSelected && <Ionicons name="checkmark" size={16} color="white" />}
          </View>
        </View>

        <Text style={styles.courseDescription}>{course.description}</Text>

        <View style={styles.courseDetails}>
          <Text style={styles.courseDetail}>
            <Text style={styles.bold}>Duration:</Text> {course.duration}
          </Text>
          <Text style={styles.courseDetail}>
            <Text style={styles.bold}>Cost:</Text> R{course.cost}
          </Text>
        </View>

        <View style={styles.courseActions}>
          <TouchableOpacity
            style={styles.detailsButton}
            onPress={() => navigateToServiceDetail(course.serviceId)}
          >
            <Text style={styles.detailsButtonText}>View Details</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.selectButton,
              isSelected && styles.selectButtonSelected
            ]}
            onPress={() => toggleCourseSelection(course.id)}
          >
            <Text style={[
              styles.selectButtonText,
              isSelected && styles.selectButtonTextSelected
            ]}>
              {isSelected ? 'Selected' : 'Select for Quote'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const sixMonthCourses = courses.filter(course => course.category === '6-month');
  const sixWeekCourses = courses.filter(course => course.category === '6-week');

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Our Training Courses</Text>
        <Text style={styles.subtitle}>
          SkilledHands offers a range of affordable home and garden skills courses designed to empower individuals.
          Browse our six-month and six-week programs below, and tap "View Details" to learn more about each one.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Six-Month Courses</Text>
        {sixMonthCourses.map(renderCourseCard)}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Six-Week Courses</Text>
        {sixWeekCourses.map(renderCourseCard)}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quote Calculator</Text>
        <Text style={styles.calculatorDescription}>
          Select the courses you're interested in to calculate your total fee. A 10% discount is applied automatically when you select 3 or more courses.
        </Text>

        {selectedCourses.length > 0 && (
          <View style={styles.selectedCourses}>
            <Text style={styles.selectedTitle}>Selected Courses ({selectedCourses.length}):</Text>
            {selectedCourses.map(courseId => {
              const course = courses.find(c => c.id === courseId);
              return course ? (
                <Text key={courseId} style={styles.selectedCourse}>
                  • {course.title} - R{course.cost}
                </Text>
              ) : null;
            })}
          </View>
        )}

        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        {quoteResult ? (
          <View style={styles.resultContainer}>
            <Text style={styles.resultText}>{quoteResult}</Text>
          </View>
        ) : null}

        <View style={styles.calculatorActions}>
          <TouchableOpacity
            style={styles.calculateButton}
            onPress={calculateQuote}
          >
            <Text style={styles.calculateButtonText}>Calculate Quote</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.resetButton}
            onPress={resetSelection}
          >
            <Text style={styles.resetButtonText}>Reset Selection</Text>
          </TouchableOpacity>
        </View>

        {quoteResult && (
          <TouchableOpacity
            style={styles.quoteButton}
            onPress={() => (navigation as any).navigate('Quote')}
          >
            <Text style={styles.quoteButtonText}>Proceed to Quote Request</Text>
          </TouchableOpacity>
        )}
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
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 16,
  },
  courseCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    marginBottom: 16,
  },
  courseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  courseTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    flex: 1,
    marginRight: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#ccc',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxSelected: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  courseDescription: {
    fontSize: 16,
    color: '#666',
    lineHeight: 22,
    marginBottom: 12,
  },
  courseDetails: {
    marginBottom: 16,
  },
  courseDetail: {
    fontSize: 14,
    color: '#34495e',
    marginBottom: 4,
  },
  bold: {
    fontWeight: 'bold',
  },
  courseActions: {
    flexDirection: 'row',
    gap: 12,
  },
  detailsButton: {
    flex: 2,
    backgroundColor: '#f0f8ff',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#007AFF',
  },
  detailsButtonText: {
    color: '#007AFF',
    fontSize: 14,
    fontWeight: '600',
  },
  selectButton: {
    flex: 3,
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  selectButtonSelected: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  selectButtonText: {
    color: '#666',
    fontSize: 14,
    fontWeight: '600',
  },
  selectButtonTextSelected: {
    color: 'white',
  },
  calculatorDescription: {
    fontSize: 16,
    color: '#666',
    lineHeight: 22,
    marginBottom: 20,
    textAlign: 'center',
  },
  selectedCourses: {
    backgroundColor: '#f0f8ff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  selectedTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  selectedCourse: {
    fontSize: 14,
    color: '#34495e',
    marginBottom: 4,
  },
  errorText: {
    color: '#ff3b30',
    textAlign: 'center',
    marginBottom: 16,
    fontSize: 16,
    fontWeight: '500',
  },
  resultContainer: {
    backgroundColor: '#e8f5e8',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#4caf50',
  },
  resultText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2e7d32',
    textAlign: 'center',
  },
  calculatorActions: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  calculateButton: {
    flex: 2,
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  calculateButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resetButton: {
    flex: 1,
    backgroundColor: '#8e8e93',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  resetButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  quoteButton: {
    backgroundColor: '#34C759',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  quoteButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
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