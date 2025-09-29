import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

interface HazardReport {
  id: string;
  title: string;
  description: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  status: 'Open' | 'In Progress' | 'Resolved' | 'Closed';
  reportedBy: string;
  reportedDate: string;
  assignedTo?: string;
  location: string;
  category: string;
}

interface SafetyMetric {
  title: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative' | 'neutral';
  icon: string;
  color: string;
}

export default function SafetyScreen() {
  const [selectedTab, setSelectedTab] = useState<'hazards' | 'compliance' | 'training'>('hazards');

  const safetyMetrics: SafetyMetric[] = [
    {
      title: 'Days Without Incident',
      value: '45',
      change: '+5 days',
      changeType: 'positive',
      icon: 'calendar',
      color: '#27AE60',
    },
    {
      title: 'Open Hazards',
      value: '3',
      change: '-2 today',
      changeType: 'positive',
      icon: 'warning',
      color: '#F39C12',
    },
    {
      title: 'Safety Score',
      value: '94%',
      change: '+2%',
      changeType: 'positive',
      icon: 'shield-checkmark',
      color: '#3498DB',
    },
    {
      title: 'Compliance Rate',
      value: '98%',
      change: 'Stable',
      changeType: 'neutral',
      icon: 'checkmark-circle',
      color: '#9B59B6',
    },
  ];

  const hazardReports: HazardReport[] = [
    {
      id: '1',
      title: 'Loose Rock Formation',
      description: 'Unstable rock formation detected in Zone A-3. Immediate attention required.',
      severity: 'High',
      status: 'In Progress',
      reportedBy: 'Mike Johnson',
      reportedDate: '2024-12-29',
      assignedTo: 'Safety Team Alpha',
      location: 'Zone A-3',
      category: 'Geological',
    },
    {
      id: '2',
      title: 'Equipment Malfunction',
      description: 'Hydraulic leak in excavator EX-002. Potential safety risk.',
      severity: 'Medium',
      status: 'Open',
      reportedBy: 'Sarah Wilson',
      reportedDate: '2024-12-29',
      location: 'Equipment Bay 2',
      category: 'Equipment',
    },
    {
      id: '3',
      title: 'Ventilation Issue',
      description: 'Reduced airflow in underground tunnel B-7.',
      severity: 'Critical',
      status: 'Resolved',
      reportedBy: 'David Brown',
      reportedDate: '2024-12-28',
      assignedTo: 'Ventilation Team',
      location: 'Tunnel B-7',
      category: 'Environmental',
    },
    {
      id: '4',
      title: 'Missing Safety Signage',
      description: 'Warning signs missing at conveyor belt junction.',
      severity: 'Low',
      status: 'Closed',
      reportedBy: 'Lisa Anderson',
      reportedDate: '2024-12-27',
      assignedTo: 'Maintenance Team',
      location: 'Conveyor Junction C-12',
      category: 'Signage',
    },
  ];

  const complianceItems = [
    {
      id: '1',
      title: 'Daily Safety Inspection',
      status: 'Completed',
      dueDate: '2024-12-29',
      completedBy: 'Safety Officer',
      priority: 'High',
    },
    {
      id: '2',
      title: 'Equipment Safety Check',
      status: 'In Progress',
      dueDate: '2024-12-29',
      completedBy: '',
      priority: 'High',
    },
    {
      id: '3',
      title: 'Emergency Drill',
      status: 'Pending',
      dueDate: '2024-12-30',
      completedBy: '',
      priority: 'Medium',
    },
    {
      id: '4',
      title: 'Safety Training Review',
      status: 'Overdue',
      dueDate: '2024-12-28',
      completedBy: '',
      priority: 'High',
    },
  ];

  const getSeverityColor = (severity: HazardReport['severity']) => {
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

  const getStatusColor = (status: HazardReport['status']) => {
    switch (status) {
      case 'Open':
        return '#E74C3C';
      case 'In Progress':
        return '#F39C12';
      case 'Resolved':
        return '#27AE60';
      case 'Closed':
        return '#95A5A6';
      default:
        return '#95A5A6';
    }
  };

  const getComplianceStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return '#27AE60';
      case 'In Progress':
        return '#3498DB';
      case 'Pending':
        return '#F39C12';
      case 'Overdue':
        return '#E74C3C';
      default:
        return '#95A5A6';
    }
  };

  const handleReportHazard = () => {
    Alert.alert(
      'Report New Hazard',
      'Would you like to report a new safety hazard?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Report', onPress: () => console.log('Reporting new hazard') },
      ]
    );
  };

  const handleHazardPress = (hazard: HazardReport) => {
    Alert.alert(
      hazard.title,
      `Severity: ${hazard.severity}\nStatus: ${hazard.status}\nLocation: ${hazard.location}\n\n${hazard.description}`,
      [
        { text: 'View Details', onPress: () => console.log('View hazard details', hazard.id) },
        { text: 'Update Status', onPress: () => console.log('Update hazard status', hazard.id) },
        { text: 'Close', style: 'cancel' },
      ]
    );
  };

  const renderHazardsTab = () => (
    <View style={styles.tabContent}>
      <View style={styles.hazardsList}>
        {hazardReports.map((hazard) => (
          <TouchableOpacity
            key={hazard.id}
            style={styles.hazardCard}
            onPress={() => handleHazardPress(hazard)}
          >
            <View style={styles.hazardHeader}>
              <View style={styles.hazardTitleContainer}>
                <Text style={styles.hazardTitle}>{hazard.title}</Text>
                <Text style={styles.hazardLocation}>{hazard.location}</Text>
              </View>
              <View style={styles.hazardBadges}>
                <View style={[styles.severityBadge, { backgroundColor: getSeverityColor(hazard.severity) + '20' }]}>
                  <Text style={[styles.severityText, { color: getSeverityColor(hazard.severity) }]}>
                    {hazard.severity}
                  </Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(hazard.status) + '20' }]}>
                  <Text style={[styles.statusText, { color: getStatusColor(hazard.status) }]}>
                    {hazard.status}
                  </Text>
                </View>
              </View>
            </View>
            <Text style={styles.hazardDescription} numberOfLines={2}>
              {hazard.description}
            </Text>
            <View style={styles.hazardFooter}>
              <Text style={styles.hazardMeta}>
                Reported by {hazard.reportedBy} • {hazard.reportedDate}
              </Text>
              {hazard.assignedTo && (
                <Text style={styles.hazardAssigned}>
                  Assigned to: {hazard.assignedTo}
                </Text>
              )}
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderComplianceTab = () => (
    <View style={styles.tabContent}>
      <View style={styles.complianceList}>
        {complianceItems.map((item) => (
          <View key={item.id} style={styles.complianceCard}>
            <View style={styles.complianceHeader}>
              <View style={styles.complianceTitleContainer}>
                <Text style={styles.complianceTitle}>{item.title}</Text>
                <Text style={styles.complianceDueDate}>Due: {item.dueDate}</Text>
              </View>
              <View style={[styles.complianceStatusBadge, { backgroundColor: getComplianceStatusColor(item.status) + '20' }]}>
                <Text style={[styles.complianceStatusText, { color: getComplianceStatusColor(item.status) }]}>
                  {item.status}
                </Text>
              </View>
            </View>
            {item.completedBy && (
              <Text style={styles.complianceCompleted}>
                Completed by: {item.completedBy}
              </Text>
            )}
            <View style={styles.compliancePriority}>
              <Ionicons
                name={item.priority === 'High' ? 'alert-circle' : 'information-circle'}
                size={16}
                color={item.priority === 'High' ? '#E74C3C' : '#3498DB'}
              />
              <Text style={[
                styles.compliancePriorityText,
                { color: item.priority === 'High' ? '#E74C3C' : '#3498DB' }
              ]}>
                {item.priority} Priority
              </Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );

  const renderTrainingTab = () => (
    <View style={styles.tabContent}>
      <View style={styles.trainingContainer}>
        <View style={styles.trainingCard}>
          <Ionicons name="school" size={40} color="#3498DB" />
          <Text style={styles.trainingTitle}>Safety Training Program</Text>
          <Text style={styles.trainingDescription}>
            Comprehensive safety training modules for all personnel
          </Text>
          <TouchableOpacity style={styles.trainingButton}>
            <Text style={styles.trainingButtonText}>Start Training</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.trainingCard}>
          <Ionicons name="certificate" size={40} color="#27AE60" />
          <Text style={styles.trainingTitle}>Certification Status</Text>
          <Text style={styles.trainingDescription}>
            Track and manage safety certifications
          </Text>
          <TouchableOpacity style={styles.trainingButton}>
            <Text style={styles.trainingButtonText}>View Certificates</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.trainingCard}>
          <Ionicons name="library" size={40} color="#9B59B6" />
          <Text style={styles.trainingTitle}>Safety Resources</Text>
          <Text style={styles.trainingDescription}>
            Access safety manuals and guidelines
          </Text>
          <TouchableOpacity style={styles.trainingButton}>
            <Text style={styles.trainingButtonText}>Browse Resources</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Safety Management</Text>
        <TouchableOpacity style={styles.reportButton} onPress={handleReportHazard}>
          <Ionicons name="add" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* Safety Metrics */}
      <View style={styles.metricsContainer}>
        {safetyMetrics.map((metric, index) => (
          <View key={index} style={styles.metricCard}>
            <View style={styles.metricHeader}>
              <View style={[styles.metricIcon, { backgroundColor: metric.color + '20' }]}>
                <Ionicons name={metric.icon as any} size={20} color={metric.color} />
              </View>
              <Text
                style={[
                  styles.metricChange,
                  {
                    color:
                      metric.changeType === 'positive'
                        ? '#27AE60'
                        : metric.changeType === 'negative'
                        ? '#E74C3C'
                        : '#7F8C8D',
                  },
                ]}
              >
                {metric.change}
              </Text>
            </View>
            <Text style={styles.metricValue}>{metric.value}</Text>
            <Text style={styles.metricTitle}>{metric.title}</Text>
          </View>
        ))}
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabNavigation}>
        <TouchableOpacity
          style={[styles.tabButton, selectedTab === 'hazards' && styles.activeTabButton]}
          onPress={() => setSelectedTab('hazards')}
        >
          <Text style={[styles.tabButtonText, selectedTab === 'hazards' && styles.activeTabButtonText]}>
            Hazards
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabButton, selectedTab === 'compliance' && styles.activeTabButton]}
          onPress={() => setSelectedTab('compliance')}
        >
          <Text style={[styles.tabButtonText, selectedTab === 'compliance' && styles.activeTabButtonText]}>
            Compliance
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabButton, selectedTab === 'training' && styles.activeTabButton]}
          onPress={() => setSelectedTab('training')}
        >
          <Text style={[styles.tabButtonText, selectedTab === 'training' && styles.activeTabButtonText]}>
            Training
          </Text>
        </TouchableOpacity>
      </View>

      {/* Tab Content */}
      <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        {selectedTab === 'hazards' && renderHazardsTab()}
        {selectedTab === 'compliance' && renderComplianceTab()}
        {selectedTab === 'training' && renderTrainingTab()}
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
  metricsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 20,
  },
  metricCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    width: (width - 52) / 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  metricHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  metricIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metricChange: {
    fontSize: 12,
    fontWeight: '600',
  },
  metricValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 4,
  },
  metricTitle: {
    fontSize: 12,
    color: '#7F8C8D',
  },
  tabNavigation: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    marginHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  activeTabButton: {
    backgroundColor: '#FF6B35',
  },
  tabButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#7F8C8D',
  },
  activeTabButtonText: {
    color: '#FFFFFF',
  },
  scrollContainer: {
    flex: 1,
  },
  tabContent: {
    paddingHorizontal: 20,
  },
  hazardsList: {
    gap: 12,
  },
  hazardCard: {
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
  hazardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  hazardTitleContainer: {
    flex: 1,
    marginRight: 12,
  },
  hazardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 4,
  },
  hazardLocation: {
    fontSize: 14,
    color: '#7F8C8D',
  },
  hazardBadges: {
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
  hazardDescription: {
    fontSize: 14,
    color: '#7F8C8D',
    lineHeight: 20,
    marginBottom: 12,
  },
  hazardFooter: {
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    paddingTop: 12,
  },
  hazardMeta: {
    fontSize: 12,
    color: '#95A5A6',
    marginBottom: 4,
  },
  hazardAssigned: {
    fontSize: 12,
    color: '#3498DB',
    fontWeight: '500',
  },
  complianceList: {
    gap: 12,
  },
  complianceCard: {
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
  complianceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  complianceTitleContainer: {
    flex: 1,
    marginRight: 12,
  },
  complianceTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 4,
  },
  complianceDueDate: {
    fontSize: 14,
    color: '#7F8C8D',
  },
  complianceStatusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignItems: 'center',
  },
  complianceStatusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  complianceCompleted: {
    fontSize: 14,
    color: '#27AE60',
    marginBottom: 8,
  },
  compliancePriority: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  compliancePriorityText: {
    fontSize: 12,
    fontWeight: '500',
  },
  trainingContainer: {
    gap: 16,
  },
  trainingCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  trainingTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  trainingDescription: {
    fontSize: 14,
    color: '#7F8C8D',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 20,
  },
  trainingButton: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  trainingButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});
