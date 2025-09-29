import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  Vibration,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function SOSScreen() {
  const [isSOSActive, setIsSOSActive] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [emergencyContacts] = useState([
    {
      id: 1,
      name: 'Control Room',
      number: '+91 98765 43210',
      type: 'Primary',
      icon: 'radio',
    },
    {
      id: 2,
      name: 'Supervisor',
      number: '+91 98765 43211',
      type: 'Secondary',
      icon: 'person',
    },
    {
      id: 3,
      name: 'Medical Emergency',
      number: '+91 98765 43212',
      type: 'Medical',
      icon: 'medical',
    },
    {
      id: 4,
      name: 'Fire Department',
      number: '+91 98765 43213',
      type: 'Fire',
      icon: 'flame',
    },
  ]);

  const [emergencyTypes] = useState([
    {
      id: 1,
      title: 'Medical Emergency',
      description: 'Injury, illness, or medical assistance needed',
      icon: 'medical',
      color: '#E74C3C',
    },
    {
      id: 2,
      title: 'Equipment Failure',
      description: 'Dangerous equipment malfunction or failure',
      icon: 'construct',
      color: '#F39C12',
    },
    {
      id: 3,
      title: 'Gas Leak',
      description: 'Dangerous gas detected or suspected',
      icon: 'warning',
      color: '#9B59B6',
    },
    {
      id: 4,
      title: 'Structural Collapse',
      description: 'Cave-in, tunnel collapse, or structural damage',
      icon: 'home',
      color: '#E67E22',
    },
    {
      id: 5,
      title: 'Fire/Explosion',
      description: 'Fire, explosion, or immediate fire risk',
      icon: 'flame',
      color: '#C0392B',
    },
    {
      id: 6,
      title: 'General Emergency',
      description: 'Other emergency requiring immediate help',
      icon: 'alert-circle',
      color: '#8E44AD',
    },
  ]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isSOSActive && countdown > 0) {
      interval = setInterval(() => {
        setCountdown(countdown - 1);
      }, 1000);
    } else if (countdown === 0 && isSOSActive) {
      // SOS timeout - automatically send alert
      handleSOSTimeout();
    }
    return () => clearInterval(interval);
  }, [isSOSActive, countdown]);

  const handleSOSTimeout = () => {
    setIsSOSActive(false);
    Vibration.vibrate([500, 200, 500, 200, 500]);
    Alert.alert(
      '🚨 SOS SENT!',
      'Emergency alert has been sent to all emergency contacts and control room. Help is on the way!\n\nStay calm and follow safety protocols.',
      [{ text: 'OK' }]
    );
  };

  const handleEmergencySOS = () => {
    Alert.alert(
      '🚨 EMERGENCY SOS',
      'This will immediately alert emergency response team and all contacts. Are you in immediate danger?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'SEND SOS NOW', 
          style: 'destructive',
          onPress: () => {
            setIsSOSActive(true);
            setCountdown(5); // 5 second countdown
            Vibration.vibrate(1000);
          }
        },
      ]
    );
  };

  const handleCancelSOS = () => {
    setIsSOSActive(false);
    setCountdown(0);
    Alert.alert('SOS Cancelled', 'Emergency alert has been cancelled.');
  };

  const handleEmergencyType = (emergencyType: any) => {
    Alert.alert(
      `Report ${emergencyType.title}`,
      `Send emergency alert for: ${emergencyType.description}`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Send Alert', 
          style: 'destructive',
          onPress: () => {
            Alert.alert(
              'Alert Sent!',
              `${emergencyType.title} alert sent to emergency response team. Help is on the way!`,
              [{ text: 'OK' }]
            );
          }
        },
      ]
    );
  };

  const handleCallContact = (contact: any) => {
    Alert.alert(
      `Call ${contact.name}`,
      `Calling ${contact.name} at ${contact.number}`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Call', onPress: () => console.log('Calling', contact.number) },
      ]
    );
  };

  if (isSOSActive) {
    return (
      <SafeAreaView style={styles.sosActiveContainer}>
        <View style={styles.sosActiveContent}>
          <View style={styles.sosActiveIcon}>
            <Ionicons name="warning" size={80} color="#FFFFFF" />
          </View>
          
          <Text style={styles.sosActiveTitle}>SOS ACTIVATING</Text>
          <Text style={styles.sosActiveSubtitle}>Emergency alert will be sent in</Text>
          
          <View style={styles.countdownContainer}>
            <Text style={styles.countdownText}>{countdown}</Text>
          </View>
          
          <Text style={styles.sosActiveDescription}>
            Help is being alerted. Stay calm and follow safety protocols.
          </Text>
          
          <TouchableOpacity style={styles.cancelButton} onPress={handleCancelSOS}>
            <Text style={styles.cancelButtonText}>CANCEL SOS</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Emergency SOS</Text>
        <View style={styles.statusIndicator}>
          <Ionicons name="shield-checkmark" size={20} color="#27AE60" />
          <Text style={styles.statusText}>Ready</Text>
        </View>
      </View>

      {/* Main SOS Button */}
      <View style={styles.sosSection}>
        <TouchableOpacity style={styles.sosButton} onPress={handleEmergencySOS}>
          <View style={styles.sosButtonContent}>
            <Ionicons name="warning" size={60} color="#FFFFFF" />
            <Text style={styles.sosButtonTitle}>EMERGENCY</Text>
            <Text style={styles.sosButtonSubtitle}>Tap for immediate help</Text>
          </View>
        </TouchableOpacity>
        
        <Text style={styles.sosDescription}>
          Press and hold for 3 seconds in case of immediate danger. 
          This will alert all emergency contacts and rescue teams.
        </Text>
      </View>

      {/* Emergency Types */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Report Specific Emergency</Text>
        <View style={styles.emergencyGrid}>
          {emergencyTypes.map((type) => (
            <TouchableOpacity
              key={type.id}
              style={styles.emergencyCard}
              onPress={() => handleEmergencyType(type)}
            >
              <View style={[styles.emergencyIcon, { backgroundColor: type.color + '20' }]}>
                <Ionicons name={type.icon as any} size={24} color={type.color} />
              </View>
              <Text style={styles.emergencyTitle}>{type.title}</Text>
              <Text style={styles.emergencyDescription}>{type.description}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Emergency Contacts */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Emergency Contacts</Text>
        <View style={styles.contactsList}>
          {emergencyContacts.map((contact) => (
            <TouchableOpacity
              key={contact.id}
              style={styles.contactCard}
              onPress={() => handleCallContact(contact)}
            >
              <View style={styles.contactIcon}>
                <Ionicons name={contact.icon as any} size={20} color="#3498DB" />
              </View>
              <View style={styles.contactInfo}>
                <Text style={styles.contactName}>{contact.name}</Text>
                <Text style={styles.contactNumber}>{contact.number}</Text>
              </View>
              <View style={styles.contactType}>
                <Text style={styles.contactTypeText}>{contact.type}</Text>
              </View>
              <Ionicons name="call" size={20} color="#27AE60" />
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Safety Instructions */}
      <View style={styles.section}>
        <View style={styles.instructionsCard}>
          <View style={styles.instructionsHeader}>
            <Ionicons name="information-circle" size={24} color="#3498DB" />
            <Text style={styles.instructionsTitle}>Emergency Instructions</Text>
          </View>
          <View style={styles.instructionsList}>
            <View style={styles.instructionItem}>
              <Text style={styles.instructionNumber}>1.</Text>
              <Text style={styles.instructionText}>Stay calm and assess the situation</Text>
            </View>
            <View style={styles.instructionItem}>
              <Text style={styles.instructionNumber}>2.</Text>
              <Text style={styles.instructionText}>Move to a safe location if possible</Text>
            </View>
            <View style={styles.instructionItem}>
              <Text style={styles.instructionNumber}>3.</Text>
              <Text style={styles.instructionText}>Use SOS button for immediate danger</Text>
            </View>
            <View style={styles.instructionItem}>
              <Text style={styles.instructionNumber}>4.</Text>
              <Text style={styles.instructionText}>Follow rescue team instructions</Text>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    paddingTop: 10,
  },
  sosActiveContainer: {
    flex: 1,
    backgroundColor: '#E74C3C',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 20,
    paddingBottom: 20,
  },
  sosActiveContent: {
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  sosActiveIcon: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
  },
  sosActiveTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 10,
    textAlign: 'center',
  },
  sosActiveSubtitle: {
    fontSize: 18,
    color: '#FFFFFF',
    marginBottom: 30,
    textAlign: 'center',
    opacity: 0.9,
  },
  countdownContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
  },
  countdownText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  sosActiveDescription: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 40,
    opacity: 0.9,
    lineHeight: 24,
  },
  cancelButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  cancelButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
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
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#27AE6020',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    gap: 6,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#27AE60',
  },
  sosSection: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 30,
  },
  sosButton: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#E74C3C',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 15,
    marginBottom: 20,
  },
  sosButtonContent: {
    alignItems: 'center',
  },
  sosButtonTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 10,
    marginBottom: 5,
  },
  sosButtonSubtitle: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  sosDescription: {
    fontSize: 16,
    color: '#7F8C8D',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20,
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
  emergencyGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  emergencyCard: {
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
  emergencyIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  emergencyTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2C3E50',
    textAlign: 'center',
    marginBottom: 4,
  },
  emergencyDescription: {
    fontSize: 12,
    color: '#7F8C8D',
    textAlign: 'center',
    lineHeight: 16,
  },
  contactsList: {
    gap: 12,
  },
  contactCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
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
  contactIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#3498DB20',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 2,
  },
  contactNumber: {
    fontSize: 14,
    color: '#7F8C8D',
  },
  contactType: {
    backgroundColor: '#F8F9FA',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginRight: 12,
  },
  contactTypeText: {
    fontSize: 12,
    color: '#7F8C8D',
    fontWeight: '500',
  },
  instructionsCard: {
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
  instructionsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  instructionsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#3498DB',
    marginLeft: 12,
  },
  instructionsList: {
    gap: 12,
  },
  instructionItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  instructionNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#3498DB',
    marginRight: 12,
    width: 20,
  },
  instructionText: {
    fontSize: 14,
    color: '#7F8C8D',
    flex: 1,
    lineHeight: 20,
  },
});
