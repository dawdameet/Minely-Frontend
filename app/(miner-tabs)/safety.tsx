import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function MinerSafetyScreen() {
  const [safetyChecklist] = useState([
    {
      id: 1,
      title: 'Personal Protective Equipment',
      items: [
        { name: 'Hard Hat', checked: true, required: true },
        { name: 'Safety Goggles', checked: true, required: true },
        { name: 'Steel-toe Boots', checked: true, required: true },
        { name: 'High-vis Vest', checked: false, required: true },
        { name: 'Gloves', checked: true, required: true },
        { name: 'Respirator', checked: false, required: false },
      ],
    },
    {
      id: 2,
      title: 'Equipment Safety Check',
      items: [
        { name: 'Tool Inspection', checked: true, required: true },
        { name: 'Equipment Calibration', checked: false, required: true },
        { name: 'Emergency Equipment', checked: true, required: true },
        { name: 'Communication Device', checked: true, required: true },
      ],
    },
    {
      id: 3,
      title: 'Environmental Checks',
      items: [
        { name: 'Air Quality Monitor', checked: true, required: true },
        { name: 'Gas Detection', checked: true, required: true },
        { name: 'Ventilation Check', checked: false, required: true },
        { name: 'Emergency Exit Clear', checked: true, required: true },
      ],
    },
  ]);

  const [safetyTips] = useState([
    {
      id: 1,
      title: 'Gas Detection',
      description: 'Always carry and check your gas detector before entering any work area.',
      icon: 'warning',
      priority: 'High',
    },
    {
      id: 2,
      title: 'Communication',
      description: 'Maintain regular contact with your supervisor and team members.',
      icon: 'radio',
      priority: 'High',
    },
    {
      id: 3,
      title: 'Emergency Exits',
      description: 'Know the location of all emergency exits in your work area.',
      icon: 'exit',
      priority: 'Medium',
    },
    {
      id: 4,
      title: 'Tool Maintenance',
      description: 'Inspect all tools before use and report any defects immediately.',
      icon: 'construct',
      priority: 'Medium',
    },
  ]);

  const [recentIncidents] = useState([
    {
      id: 1,
      title: 'Minor Equipment Malfunction',
      location: 'Tunnel A-5',
      date: '2024-12-28',
      status: 'Resolved',
      severity: 'Low',
    },
    {
      id: 2,
      title: 'Gas Leak Detection',
      location: 'Zone B-3',
      date: '2024-12-27',
      status: 'Under Investigation',
      severity: 'High',
    },
    {
      id: 3,
      title: 'Ventilation Issue',
      location: 'Tunnel C-2',
      date: '2024-12-26',
      status: 'Resolved',
      severity: 'Medium',
    },
  ]);

  const handleReportIncident = () => {
    Alert.alert(
      'Report Safety Incident',
      'What type of incident would you like to report?',
      [
        { text: 'Near Miss', onPress: () => console.log('Near miss reported') },
        { text: 'Equipment Issue', onPress: () => console.log('Equipment issue reported') },
        { text: 'Environmental Hazard', onPress: () => console.log('Environmental hazard reported') },
        { text: 'Injury', onPress: () => console.log('Injury reported') },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const handleSafetyTraining = () => {
    Alert.alert(
      'Safety Training',
      'Access safety training modules and certifications.',
      [
        { text: 'Gas Safety', onPress: () => console.log('Gas safety training') },
        { text: 'Equipment Training', onPress: () => console.log('Equipment training') },
        { text: 'Emergency Procedures', onPress: () => console.log('Emergency procedures') },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High':
        return '#E74C3C';
      case 'Medium':
        return '#F39C12';
      case 'Low':
        return '#27AE60';
      default:
        return '#95A5A6';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'High':
        return '#E74C3C';
      case 'Medium':
        return '#F39C12';
      case 'Low':
        return '#27AE60';
      default:
        return '#95A5A6';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Resolved':
        return '#27AE60';
      case 'Under Investigation':
        return '#F39C12';
      case 'Open':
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
          <Text style={styles.headerTitle}>Safety Center</Text>
          <TouchableOpacity style={styles.reportButton} onPress={handleReportIncident}>
            <Ionicons name="add" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Safety Status */}
        <View style={styles.section}>
          <View style={styles.safetyStatus}>
            <View style={styles.safetyStatusHeader}>
              <Ionicons name="shield-checkmark" size={32} color="#27AE60" />
              <View style={styles.safetyStatusInfo}>
                <Text style={styles.safetyStatusTitle}>Safety Status: GOOD</Text>
                <Text style={styles.safetyStatusSubtitle}>All safety checks completed</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Safety Checklist */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Pre-Shift Safety Checklist</Text>
          {safetyChecklist.map((category) => (
            <View key={category.id} style={styles.checklistCategory}>
              <Text style={styles.categoryTitle}>{category.title}</Text>
              {category.items.map((item, index) => (
                <View key={index} style={styles.checklistItem}>
                  <View style={styles.checklistLeft}>
                    <Ionicons
                      name={item.checked ? 'checkmark-circle' : 'ellipse-outline'}
                      size={20}
                      color={item.checked ? '#27AE60' : '#BDC3C7'}
                    />
                    <Text style={[
                      styles.checklistText,
                      !item.checked && item.required && styles.requiredItem
                    ]}>
                      {item.name}
                    </Text>
                  </View>
                  {item.required && (
                    <View style={styles.requiredBadge}>
                      <Text style={styles.requiredText}>Required</Text>
                    </View>
                  )}
                </View>
              ))}
            </View>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity style={styles.actionCard} onPress={handleReportIncident}>
              <Ionicons name="warning" size={24} color="#E74C3C" />
              <Text style={styles.actionTitle}>Report Incident</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard} onPress={handleSafetyTraining}>
              <Ionicons name="school" size={24} color="#3498DB" />
              <Text style={styles.actionTitle}>Safety Training</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard}>
              <Ionicons name="document-text" size={24} color="#27AE60" />
              <Text style={styles.actionTitle}>Safety Manual</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionCard}>
              <Ionicons name="call" size={24} color="#F39C12" />
              <Text style={styles.actionTitle}>Emergency Call</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Safety Tips */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Safety Tips</Text>
          <View style={styles.tipsList}>
            {safetyTips.map((tip) => (
              <View key={tip.id} style={styles.tipCard}>
                <View style={styles.tipHeader}>
                  <View style={styles.tipIcon}>
                    <Ionicons name={tip.icon as any} size={20} color={getPriorityColor(tip.priority)} />
                  </View>
                  <View style={styles.tipInfo}>
                    <Text style={styles.tipTitle}>{tip.title}</Text>
                    <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(tip.priority) + '20' }]}>
                      <Text style={[styles.priorityText, { color: getPriorityColor(tip.priority) }]}>
                        {tip.priority} Priority
                      </Text>
                    </View>
                  </View>
                </View>
                <Text style={styles.tipDescription}>{tip.description}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Recent Incidents */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Safety Incidents</Text>
          <View style={styles.incidentsList}>
            {recentIncidents.map((incident) => (
              <View key={incident.id} style={styles.incidentCard}>
                <View style={styles.incidentHeader}>
                  <View style={styles.incidentInfo}>
                    <Text style={styles.incidentTitle}>{incident.title}</Text>
                    <Text style={styles.incidentLocation}>{incident.location} • {incident.date}</Text>
                  </View>
                  <View style={styles.incidentBadges}>
                    <View style={[styles.severityBadge, { backgroundColor: getSeverityColor(incident.severity) + '20' }]}>
                      <Text style={[styles.severityText, { color: getSeverityColor(incident.severity) }]}>
                        {incident.severity}
                      </Text>
                    </View>
                    <View style={[styles.statusBadge, { backgroundColor: getStatusColor(incident.status) + '20' }]}>
                      <Text style={[styles.statusText, { color: getStatusColor(incident.status) }]}>
                        {incident.status}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Emergency Information */}
        <View style={styles.section}>
          <View style={styles.emergencyInfo}>
            <View style={styles.emergencyHeader}>
              <Ionicons name="information-circle" size={24} color="#E74C3C" />
              <Text style={styles.emergencyTitle}>Emergency Procedures</Text>
            </View>
            <Text style={styles.emergencyText}>
              In case of emergency: Stay calm, move to safety, use SOS button, 
              follow evacuation procedures, and wait for rescue team instructions.
            </Text>
            <TouchableOpacity style={styles.emergencyButton}>
              <Text style={styles.emergencyButtonText}>View Full Procedures</Text>
            </TouchableOpacity>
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
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2C3E50',
  },
  reportButton: {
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
  safetyStatus: {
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
  safetyStatusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  safetyStatusInfo: {
    marginLeft: 16,
  },
  safetyStatusTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#27AE60',
    marginBottom: 4,
  },
  safetyStatusSubtitle: {
    fontSize: 14,
    color: '#7F8C8D',
  },
  checklistCategory: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 12,
  },
  checklistItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  checklistLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  checklistText: {
    fontSize: 14,
    color: '#2C3E50',
    marginLeft: 12,
  },
  requiredItem: {
    color: '#E74C3C',
    fontWeight: '500',
  },
  requiredBadge: {
    backgroundColor: '#E74C3C20',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  requiredText: {
    fontSize: 12,
    color: '#E74C3C',
    fontWeight: '500',
  },
  quickActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    width: '48%',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2C3E50',
    marginTop: 8,
    textAlign: 'center',
  },
  tipsList: {
    gap: 12,
  },
  tipCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  tipIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F8F9FA',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  tipInfo: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 4,
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  priorityText: {
    fontSize: 12,
    fontWeight: '600',
  },
  tipDescription: {
    fontSize: 14,
    color: '#7F8C8D',
    lineHeight: 20,
  },
  incidentsList: {
    gap: 12,
  },
  incidentCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  incidentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  incidentInfo: {
    flex: 1,
    marginRight: 12,
  },
  incidentTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 4,
  },
  incidentLocation: {
    fontSize: 14,
    color: '#7F8C8D',
  },
  incidentBadges: {
    gap: 6,
  },
  severityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignItems: 'center',
  },
  severityText: {
    fontSize: 12,
    fontWeight: '600',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignItems: 'center',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  emergencyInfo: {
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
  emergencyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  emergencyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#E74C3C',
    marginLeft: 12,
  },
  emergencyText: {
    fontSize: 14,
    color: '#7F8C8D',
    lineHeight: 20,
    marginBottom: 16,
  },
  emergencyButton: {
    backgroundColor: '#E74C3C',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  emergencyButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});
