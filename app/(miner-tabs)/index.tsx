import React, { useState, useEffect } from 'react';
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

export default function MinerDashboard() {
  const [currentShift, setCurrentShift] = useState('Morning Shift');
  const [shiftStartTime] = useState('06:00 AM');
  const [workingHours, setWorkingHours] = useState('02:45');
  const [safetyStatus, setSafetyStatus] = useState('Safe');
  const [lastCheckIn] = useState('10 minutes ago');

  // Simulate working hours timer
  useEffect(() => {
    const interval = setInterval(() => {
      const start = new Date();
      start.setHours(6, 0, 0, 0); // 6 AM start
      const now = new Date();
      const diff = now.getTime() - start.getTime();
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      setWorkingHours(`${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`);
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const handleSOS = () => {
    Alert.alert(
      '🚨 EMERGENCY SOS',
      'Are you in immediate danger? This will alert emergency response team.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'SEND SOS', 
          style: 'destructive',
          onPress: () => {
            Alert.alert(
              'SOS SENT!',
              'Emergency alert sent to control room and rescue team. Help is on the way!\n\nStay calm and follow safety protocols.',
              [{ text: 'OK' }]
            );
          }
        },
      ]
    );
  };

  const handleQuickCheckIn = () => {
    Alert.alert(
      'Safety Check-in',
      'Confirm your current safety status',
      [
        { text: 'I\'m Safe', onPress: () => setSafetyStatus('Safe') },
        { text: 'Need Assistance', onPress: () => setSafetyStatus('Needs Help') },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const handleReportHazard = () => {
    Alert.alert(
      'Report Hazard',
      'What type of hazard would you like to report?',
      [
        { text: 'Gas Leak', onPress: () => console.log('Gas leak reported') },
        { text: 'Equipment Issue', onPress: () => console.log('Equipment issue reported') },
        { text: 'Structural Problem', onPress: () => console.log('Structural problem reported') },
        { text: 'Other', onPress: () => console.log('Other hazard reported') },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const statusCards = [
    {
      title: 'Current Shift',
      value: currentShift,
      icon: 'time',
      color: '#3498DB',
      subtitle: `Started at ${shiftStartTime}`,
    },
    {
      title: 'Working Hours',
      value: workingHours,
      icon: 'stopwatch',
      color: '#FF6B35',
      subtitle: 'Hours today',
    },
    {
      title: 'Safety Status',
      value: safetyStatus,
      icon: 'shield-checkmark',
      color: safetyStatus === 'Safe' ? '#27AE60' : '#E74C3C',
      subtitle: `Last check: ${lastCheckIn}`,
    },
    {
      title: 'Location Zone',
      value: 'Tunnel B-7',
      icon: 'location',
      color: '#9B59B6',
      subtitle: 'Underground Level 2',
    },
  ];

  const quickActions = [
    {
      title: 'Emergency SOS',
      description: 'Send immediate help alert',
      icon: 'warning',
      color: '#E74C3C',
      onPress: handleSOS,
      isEmergency: true,
    },
    {
      title: 'Safety Check-in',
      description: 'Update your safety status',
      icon: 'checkmark-circle',
      color: '#27AE60',
      onPress: handleQuickCheckIn,
    },
    {
      title: 'Report Hazard',
      description: 'Report safety concerns',
      icon: 'alert-circle',
      color: '#F39C12',
      onPress: handleReportHazard,
    },
    {
      title: 'Call Supervisor',
      description: 'Contact your supervisor',
      icon: 'call',
      color: '#3498DB',
      onPress: () => Alert.alert('Calling', 'Connecting to supervisor...'),
    },
  ];

  const recentAlerts = [
    {
      id: 1,
      type: 'Safety Reminder',
      message: 'Wear protective equipment in Zone A-3',
      time: '30 minutes ago',
      icon: 'shield',
      color: '#3498DB',
    },
    {
      id: 2,
      type: 'Shift Update',
      message: 'Break time in 1 hour',
      time: '1 hour ago',
      icon: 'time',
      color: '#F39C12',
    },
    {
      id: 3,
      type: 'Equipment Alert',
      message: 'Maintenance scheduled for Drill DR-08',
      time: '2 hours ago',
      icon: 'construct',
      color: '#9B59B6',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good Morning</Text>
            <Text style={styles.minerName}>Miner Dashboard</Text>
          </View>
          <TouchableOpacity style={styles.emergencyButton} onPress={handleSOS}>
            <Ionicons name="warning" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Status Cards */}
        <View style={styles.statusContainer}>
          {statusCards.map((card, index) => (
            <View key={index} style={styles.statusCard}>
              <View style={styles.statusHeader}>
                <View style={[styles.statusIcon, { backgroundColor: card.color + '20' }]}>
                  <Ionicons name={card.icon as any} size={20} color={card.color} />
                </View>
              </View>
              <Text style={styles.statusValue}>{card.value}</Text>
              <Text style={styles.statusTitle}>{card.title}</Text>
              <Text style={styles.statusSubtitle}>{card.subtitle}</Text>
            </View>
          ))}
        </View>

        {/* Emergency SOS Button */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.sosButton} onPress={handleSOS}>
            <View style={styles.sosContent}>
              <Ionicons name="warning" size={40} color="#FFFFFF" />
              <View style={styles.sosText}>
                <Text style={styles.sosTitle}>EMERGENCY SOS</Text>
                <Text style={styles.sosDescription}>Tap for immediate help</Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            {quickActions.slice(1).map((action, index) => (
              <TouchableOpacity key={index} style={styles.actionCard} onPress={action.onPress}>
                <View style={[styles.actionIcon, { backgroundColor: action.color + '20' }]}>
                  <Ionicons name={action.icon as any} size={24} color={action.color} />
                </View>
                <Text style={styles.actionTitle}>{action.title}</Text>
                <Text style={styles.actionDescription}>{action.description}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Recent Alerts */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Alerts</Text>
          <View style={styles.alertsList}>
            {recentAlerts.map((alert) => (
              <View key={alert.id} style={styles.alertItem}>
                <View style={[styles.alertIcon, { backgroundColor: alert.color + '20' }]}>
                  <Ionicons name={alert.icon as any} size={20} color={alert.color} />
                </View>
                <View style={styles.alertContent}>
                  <Text style={styles.alertType}>{alert.type}</Text>
                  <Text style={styles.alertMessage}>{alert.message}</Text>
                  <Text style={styles.alertTime}>{alert.time}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Safety Tips */}
        <View style={styles.section}>
          <View style={styles.safetyTip}>
            <View style={styles.safetyTipHeader}>
              <Ionicons name="bulb" size={24} color="#F39C12" />
              <Text style={styles.safetyTipTitle}>Safety Tip of the Day</Text>
            </View>
            <Text style={styles.safetyTipText}>
              Always maintain three points of contact when climbing ladders. 
              Keep your body centered between the side rails.
            </Text>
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
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  greeting: {
    fontSize: 16,
    color: '#7F8C8D',
  },
  minerName: {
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
  statusContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 20,
  },
  statusCard: {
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
  statusHeader: {
    marginBottom: 12,
  },
  statusIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 4,
  },
  statusTitle: {
    fontSize: 14,
    color: '#7F8C8D',
    marginBottom: 2,
  },
  statusSubtitle: {
    fontSize: 12,
    color: '#95A5A6',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 16,
  },
  sosButton: {
    backgroundColor: '#E74C3C',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  sosContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sosText: {
    marginLeft: 16,
    alignItems: 'center',
  },
  sosTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  sosDescription: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    width: (width - 52) / 2,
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
  actionIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2C3E50',
    textAlign: 'center',
    marginBottom: 4,
  },
  actionDescription: {
    fontSize: 12,
    color: '#7F8C8D',
    textAlign: 'center',
  },
  alertsList: {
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
  alertItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  alertIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  alertContent: {
    flex: 1,
  },
  alertType: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 2,
  },
  alertMessage: {
    fontSize: 14,
    color: '#7F8C8D',
    marginBottom: 4,
  },
  alertTime: {
    fontSize: 12,
    color: '#95A5A6',
  },
  safetyTip: {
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
  safetyTipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  safetyTipTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#F39C12',
    marginLeft: 12,
  },
  safetyTipText: {
    fontSize: 14,
    color: '#7F8C8D',
    lineHeight: 20,
  },
});
