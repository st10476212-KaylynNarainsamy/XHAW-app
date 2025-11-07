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
  StyleSheet,
} from 'react-native';

type Course = {
  id: string;
  name: string;
  price: number;
  selected: boolean;
};

export default function CourseSelectionScreen() {
  const [courses, setCourses] = useState<Course[]>([
    { id: 'cleaning', name: 'Cleaning Course', price: 299.99, selected: false },
    { id: 'cooking', name: 'Cooking Course', price: 349.99, selected: false },
    { id: 'gardening', name: 'Gardening Course', price: 279.99, selected: false },
    { id: 'home_maintenance', name: 'Home Maintenance Course', price: 399.99, selected: false },
    { id: 'pool_care', name: 'Pool Care Course', price: 449.99, selected: false },
    { id: 'sewing', name: 'Sewing Course', price: 329.99, selected: false },
  ]);

  const [error, setError] = useState('');
  const [result, setResult] = useState('');

  const toggleCourseSelection = (courseId: string) => {
    setCourses(prevCourses =>
      prevCourses.map(course =>
        course.id === courseId
          ? { ...course, selected: !course.selected }
          : course
      )
    );
    if (error) setError('');
    if (result) setResult('');
  };

  const calculateTotal = () => {
    const selectedCourses = courses.filter(course => course.selected);

    if (selectedCourses.length === 0) {
      setError('⚠ Please select at least one course.');
      setResult('');
      return;
    }

    setError('');

    let total = selectedCourses.reduce((sum, course) => sum + course.price, 0);

    let discount = 0;
    if (selectedCourses.length >= 3) {
      discount = total * 0.1;
      total = total - discount;
    }

    if (discount > 0) {
      setResult(`Total: R${total.toFixed(2)} (10% discount applied: -R${discount.toFixed(2)})`);
    } else {
      setResult(`Total: R${total.toFixed(2)}`);
    }
  };

  const resetSelection = () => {
    setCourses(prevCourses =>
      prevCourses.map(course => ({ ...course, selected: false }))
    );
    setError('');
    setResult('');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Course Selection</Text>
        <Text style={styles.subtitle}>Select the courses you're interested in</Text>
      </View>

      <View style={styles.coursesContainer}>
        {courses.map(course => (
          <TouchableOpacity
            key={course.id}
            style={[
              styles.courseCard,
              course.selected && styles.courseCardSelected
            ]}
            onPress={() => toggleCourseSelection(course.id)}
          >
            <View style={styles.courseInfo}>
              <Text style={styles.courseName}>{course.name}</Text>
              <Text style={styles.coursePrice}>R{course.price.toFixed(2)}</Text>
            </View>
            <View style={[
              styles.checkbox,
              course.selected && styles.checkboxSelected
            ]}>
              {course.selected && <Text style={styles.checkmark}>✓</Text>}
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      {result ? (
        <View style={styles.resultContainer}>
          <Text style={styles.resultText}>{result}</Text>
        </View>
      ) : null}

      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          style={styles.calculateButton}
          onPress={calculateTotal}
        >
          <Text style={styles.calculateButtonText}>Calculate Total</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.resetButton}
          onPress={resetSelection}
        >
          <Text style={styles.resetButtonText}>Reset Selection</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.noticeContainer}>
        <Text style={styles.noticeText}>
          💡 Get 10% discount when you select 3 or more courses!
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    backgroundColor: 'white',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  coursesContainer: {
    padding: 16,
  },
  courseCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'white',
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e0e0e0',
  },
  courseCardSelected: {
    borderColor: '#007AFF',
    backgroundColor: '#f0f8ff',
  },
  courseInfo: {
    flex: 1,
  },
  courseName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  coursePrice: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: 'bold',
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
  checkmark: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  errorText: {
    color: '#ff3b30',
    textAlign: 'center',
    margin: 16,
    fontSize: 16,
    fontWeight: '500',
  },
  resultContainer: {
    backgroundColor: '#e8f5e8',
    padding: 16,
    margin: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#4caf50',
  },
  resultText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2e7d32',
    textAlign: 'center',
  },
  buttonsContainer: {
    padding: 16,
    gap: 12,
  },
  calculateButton: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  calculateButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  resetButton: {
    backgroundColor: '#8e8e93',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  resetButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  noticeContainer: {
    backgroundColor: '#fff3cd',
    padding: 16,
    margin: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#ffc107',
  },
  noticeText: {
    color: '#856404',
    textAlign: 'center',
    fontSize: 14,
  },
});