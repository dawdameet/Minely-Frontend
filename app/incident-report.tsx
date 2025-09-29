import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  Alert,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

const { width } = Dimensions.get('window');

export default function IncidentReportScreen() {
  const [reportData, setReportData] = useState({
    reporterName: '',
    reporterPhone: '',
    reporterEmail: '',
    incidentType: '',
    location: '',
    description: '',
    severity: 'Medium',
    witnessCount: '0',
    emergencyServices: false,
  });

  const incidentTypes = [
    { id: 'accident', title: 'Accident/Injury', icon: 'medical', color: '#E74C3C' },
    { id: 'fire', title: 'Fire/Explosion', icon: 'flame', color: '#C0392B' },
    { id: 'gas', title: 'Gas Leak', icon: 'warning', color: '#9B59B6' },
    { id: 'collapse', title: 'Structural Collapse', icon: 'home', color: '#E67E22' },
    { id: 'equipment', title: 'Equipment Failure', icon: 'construct', color: '#F39C12' },
    { id: 'environmental', title: 'Environmental Hazard', icon: 'leaf', color: '#27AE60' },
    { id: 'security', title: 'Security Incident', icon: 'shield', color: '#8E44AD' },
    { id: 'other', title: 'Other Emergency', icon: 'alert-circle', color: '#34495E' },
  ];

  const severityLevels = ['Low', 'Medium', 'High', 'Critical'];

  const handleSubmitReport = () => {
    if (!reportData.reporterName || !reportData.reporterPhone || !reportData.incidentType || !reportData.location || !reportData.description) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    Alert.alert(
      'Submit Incident Report',
      'Are you sure you want to submit this incident report? Emergency services will be notified if required.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Submit Report', 
          onPress: () => {
            Alert.alert(
              'Report Submitted!',
              'Your incident report has been submitted successfully. Emergency response team has been notified.\n\nReport ID: INC-' + Date.now(),
              [
                { 
                  text: 'OK', 
                  onPress: () => router.replace('/auth')
                }
              ]
            );
          }
        },
      ]
    );
  };

  const handleEmergencyCall = () => {
    Alert.alert(
      'Emergency Call',
      'Call emergency services immediately?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Call 108', onPress: () => console.log('Calling emergency services') },
      ]
    );
  };

  const getIncidentTypeColor = (typeId: string) => {
    const type = incidentTypes.find(t => t.id === typeId);
    return type ? type.color : '#95A5A6';
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Low':
        return '#27AE60';
      case 'Medium':
        return '#F39C12';
      case 'High':
        return '#E67E22';
      case 'Critical':
        return '#E74C3C';
      default:
        return '#95A5A6';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#2C3E50" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Report Incident</Text>
          <TouchableOpacity style={styles.emergencyButton} onPress={handleEmergencyCall}>
            <Ionicons name="call" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Emergency Notice */}
        <View style={styles.emergencyNotice}>
          <Ionicons name="warning" size={24} color="#E74C3C" />
          <View style={styles.emergencyNoticeText}>
            <Text style={styles.emergencyTitle}>Emergency Reporting</Text>
            <Text style={styles.emergencyDescription}>
              If this is a life-threatening emergency, call 108 immediately before filling this form.
            </Text>
          </View>
        </View>

        {/* Reporter Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Reporter Information</Text>
          <View style={styles.formCard}>
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Full Name *</Text>
              <TextInput
                style={styles.textInput}
                placeholder="Enter your full name"
                value={reportData.reporterName}
                onChangeText={(text) => setReportData({ ...reportData, reporterName: text })}
              />
            </View>
            
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Phone Number *</Text>
              <TextInput
                style={styles.textInput}
                placeholder="Enter your phone number"
                value={reportData.reporterPhone}
                onChangeText={(text) => setReportData({ ...reportData, reporterPhone: text })}
                keyboardType="phone-pad"
              />
            </View>
            
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Email Address</Text>
              <TextInput
                style={styles.textInput}
                placeholder="Enter your email (optional)"
                value={reportData.reporterEmail}
                onChangeText={(text) => setReportData({ ...reportData, reporterEmail: text })}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
          </View>
        </View>

        {/* Incident Type */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Incident Type *</Text>
          <View style={styles.incidentTypesGrid}>
            {incidentTypes.map((type) => (
              <TouchableOpacity
                key={type.id}
                style={[
                  styles.incidentTypeCard,
                  reportData.incidentType === type.id && styles.selectedIncidentType,
                  reportData.incidentType === type.id && { borderColor: type.color },
                ]}
                onPress={() => setReportData({ ...reportData, incidentType: type.id })}
              >
                <View style={[styles.incidentTypeIcon, { backgroundColor: type.color + '20' }]}>
                  <Ionicons name={type.icon as any} size={20} color={type.color} />
                </View>
                <Text style={[
                  styles.incidentTypeText,
                  reportData.incidentType === type.id && { color: type.color, fontWeight: '600' }
                ]}>
                  {type.title}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Incident Details */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Incident Details</Text>
          <View style={styles.formCard}>
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Location *</Text>
              <TextInput
                style={styles.textInput}
                placeholder="Exact location of the incident"
                value={reportData.location}
                onChangeText={(text) => setReportData({ ...reportData, location: text })}
              />
            </View>
            
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Severity Level *</Text>
              <View style={styles.severityOptions}>
                {severityLevels.map((level) => (
                  <TouchableOpacity
                    key={level}
                    style={[
                      styles.severityOption,
                      reportData.severity === level && styles.selectedSeverity,
                      reportData.severity === level && { backgroundColor: getSeverityColor(level) + '20', borderColor: getSeverityColor(level) },
                    ]}
                    onPress={() => setReportData({ ...reportData, severity: level })}
                  >
                    <Text style={[
                      styles.severityText,
                      reportData.severity === level && { color: getSeverityColor(level), fontWeight: '600' }
                    ]}>
                      {level}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Number of People Involved</Text>
              <TextInput
                style={styles.textInput}
                placeholder="Number of witnesses or people affected"
                value={reportData.witnessCount}
                onChangeText={(text) => setReportData({ ...reportData, witnessCount: text })}
                keyboardType="numeric"
              />
            </View>
            
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Detailed Description *</Text>
              <TextInput
                style={[styles.textInput, styles.textArea]}
                placeholder="Describe what happened in detail..."
                value={reportData.description}
                onChangeText={(text) => setReportData({ ...reportData, description: text })}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
              />
            </View>
            
            <TouchableOpacity
              style={styles.checkboxContainer}
              onPress={() => setReportData({ ...reportData, emergencyServices: !reportData.emergencyServices })}
            >
              <Ionicons
                name={reportData.emergencyServices ? 'checkbox' : 'square-outline'}
                size={20}
                color={reportData.emergencyServices ? '#27AE60' : '#BDC3C7'}
              />
              <Text style={styles.checkboxText}>
                Emergency services have been contacted
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Submit Button */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.submitButton} onPress={handleSubmitReport}>
            <Ionicons name="send" size={20} color="#FFFFFF" />
            <Text style={styles.submitButtonText}>Submit Incident Report</Text>
          </TouchableOpacity>
        </View>

        {/* Important Information */}
        <View style={styles.section}>
          <View style={styles.infoCard}>
            <View style={styles.infoHeader}>
              <Ionicons name="information-circle" size={24} color="#3498DB" />
              <Text style={styles.infoTitle}>Important Information</Text>
            </View>
            <View style={styles.infoList}>
              <View style={styles.infoItem}>
                <Text style={styles.infoBullet}>•</Text>
                <Text style={styles.infoText}>Your report will be immediately forwarded to emergency response teams</Text>
              </View>
              <View style={styles.infoItem}>
                <Text style={styles.infoBullet}>•</Text>
                <Text style={styles.infoText}>You may be contacted for additional information</Text>
              </View>
              <View style={styles.infoItem}>
                <Text style={styles.infoBullet}>•</Text>
                <Text style={styles.infoText}>All reports are confidential and used for safety purposes only</Text>
              </View>
              <View style={styles.infoItem}>
                <Text style={styles.infoBullet}>•</Text>
                <Text style={styles.infoText}>For immediate emergencies, always call 108 first</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    paddingTop: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2C3E50',
  },
  emergencyButton: {
    backgroundColor: '#E74C3C',
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  emergencyNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E74C3C20',
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#E74C3C',
  },
  emergencyNoticeText: {
    flex: 1,
    marginLeft: 12,
  },
  emergencyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#E74C3C',
    marginBottom: 4,
  },
  emergencyDescription: {
    fontSize: 14,
    color: '#C0392B',
    lineHeight: 18,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 16,
  },
  formCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#E9ECEF',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#2C3E50',
    backgroundColor: '#FFFFFF',
  },
  textArea: {
    height: 100,
    paddingTop: 12,
  },
  incidentTypesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  incidentTypeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    width: (width - 52) / 2,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E9ECEF',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  selectedIncidentType: {
    borderWidth: 2,
  },
  incidentTypeIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  incidentTypeText: {
    fontSize: 12,
    color: '#2C3E50',
    textAlign: 'center',
    lineHeight: 16,
  },
  severityOptions: {
    flexDirection: 'row',
    gap: 8,
  },
  severityOption: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E9ECEF',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
  },
  selectedSeverity: {
    borderWidth: 2,
  },
  severityText: {
    fontSize: 14,
    color: '#2C3E50',
    fontWeight: '500',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  checkboxText: {
    fontSize: 14,
    color: '#2C3E50',
    flex: 1,
  },
  submitButton: {
    backgroundColor: '#E74C3C',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#3498DB',
    marginLeft: 12,
  },
  infoList: {
    gap: 8,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  infoBullet: {
    fontSize: 16,
    color: '#3498DB',
    marginRight: 8,
    marginTop: 2,
  },
  infoText: {
    fontSize: 14,
    color: '#7F8C8D',
    flex: 1,
    lineHeight: 20,
  },
});
