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
import { router } from 'expo-router';

export default function MinerProfileScreen() {
  const [minerProfile] = useState({
    name: 'Rajesh Kumar',
    employeeId: 'MIN-2024-045',
    role: 'Underground Miner',
    department: 'Mining Operations',
    email: 'rajesh.kumar@coalmine.com',
    phone: '+91 98765 43214',
    joinDate: '2023-08-20',
    experience: '5 years',
    currentShift: 'Morning Shift',
    supervisor: 'John Smith',
    emergencyContact: {
      name: 'Priya Kumar',
      relation: 'Wife',
      phone: '+91 98765 43215',
    },
  });

  const [safetyStats] = useState({
    daysWithoutIncident: 45,
    safetyTrainingsCompleted: 12,
    hazardsReported: 3,
    safetyScore: 96,
  });

  const [certifications] = useState([
    'Underground Mining Safety',
    'Gas Detection Training',
    'Emergency Response',
    'Equipment Operation',
    'First Aid Certified',
  ]);

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive',
          onPress: () => {
            Alert.alert('Logged Out', 'You have been successfully logged out.', [
              { text: 'OK', onPress: () => router.replace('/auth') }
            ]);
          }
        },
      ]
    );
  };

  const handleEmergencyContact = () => {
    Alert.alert(
      'Emergency Contact',
      `Call ${minerProfile.emergencyContact.name} (${minerProfile.emergencyContact.relation})?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Call', onPress: () => console.log('Calling emergency contact') },
      ]
    );
  };

  const handleUpdateProfile = () => {
    Alert.alert('Update Profile', 'Profile update functionality will be implemented here.');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>My Profile</Text>
          <TouchableOpacity style={styles.editButton} onPress={handleUpdateProfile}>
            <Ionicons name="create-outline" size={24} color="#E74C3C" />
          </TouchableOpacity>
        </View>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {minerProfile.name.split(' ').map(n => n[0]).join('')}
              </Text>
            </View>
            <View style={styles.statusIndicator} />
          </View>
          
          <View style={styles.profileInfo}>
            <Text style={styles.userName}>{minerProfile.name}</Text>
            <Text style={styles.userRole}>{minerProfile.role}</Text>
            <Text style={styles.userDepartment}>{minerProfile.department}</Text>
          </View>

          <View style={styles.profileDetails}>
            <View style={styles.detailRow}>
              <Ionicons name="id-card-outline" size={16} color="#7F8C8D" />
              <Text style={styles.detailText}>ID: {minerProfile.employeeId}</Text>
            </View>
            <View style={styles.detailRow}>
              <Ionicons name="time-outline" size={16} color="#7F8C8D" />
              <Text style={styles.detailText}>Shift: {minerProfile.currentShift}</Text>
            </View>
            <View style={styles.detailRow}>
              <Ionicons name="person-outline" size={16} color="#7F8C8D" />
              <Text style={styles.detailText}>Supervisor: {minerProfile.supervisor}</Text>
            </View>
            <View style={styles.detailRow}>
              <Ionicons name="calendar-outline" size={16} color="#7F8C8D" />
              <Text style={styles.detailText}>Experience: {minerProfile.experience}</Text>
            </View>
          </View>
        </View>

        {/* Safety Statistics */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Safety Statistics</Text>
          <View style={styles.statsContainer}>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{safetyStats.daysWithoutIncident}</Text>
              <Text style={styles.statLabel}>Days Safe</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{safetyStats.safetyScore}%</Text>
              <Text style={styles.statLabel}>Safety Score</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{safetyStats.safetyTrainingsCompleted}</Text>
              <Text style={styles.statLabel}>Trainings</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{safetyStats.hazardsReported}</Text>
              <Text style={styles.statLabel}>Hazards Reported</Text>
            </View>
          </View>
        </View>

        {/* Emergency Contact */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Emergency Contact</Text>
          <TouchableOpacity style={styles.emergencyCard} onPress={handleEmergencyContact}>
            <View style={styles.emergencyIcon}>
              <Ionicons name="call" size={24} color="#E74C3C" />
            </View>
            <View style={styles.emergencyInfo}>
              <Text style={styles.emergencyName}>{minerProfile.emergencyContact.name}</Text>
              <Text style={styles.emergencyRelation}>{minerProfile.emergencyContact.relation}</Text>
              <Text style={styles.emergencyPhone}>{minerProfile.emergencyContact.phone}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#BDC3C7" />
          </TouchableOpacity>
        </View>

        {/* Certifications */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Safety Certifications</Text>
          <View style={styles.certificationsContainer}>
            {certifications.map((cert, index) => (
              <View key={index} style={styles.certificationBadge}>
                <Ionicons name="ribbon-outline" size={16} color="#27AE60" />
                <Text style={styles.certificationText}>{cert}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Contact Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact Information</Text>
          <View style={styles.contactCard}>
            <View style={styles.contactRow}>
              <Ionicons name="mail-outline" size={20} color="#7F8C8D" />
              <Text style={styles.contactText}>{minerProfile.email}</Text>
            </View>
            <View style={styles.contactRow}>
              <Ionicons name="call-outline" size={20} color="#7F8C8D" />
              <Text style={styles.contactText}>{minerProfile.phone}</Text>
            </View>
            <View style={styles.contactRow}>
              <Ionicons name="calendar-outline" size={20} color="#7F8C8D" />
              <Text style={styles.contactText}>Joined: {minerProfile.joinDate}</Text>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="shield-checkmark-outline" size={20} color="#27AE60" />
              <Text style={styles.actionButtonText}>Safety Training</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="document-text-outline" size={20} color="#3498DB" />
              <Text style={styles.actionButtonText}>Work History</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="settings-outline" size={20} color="#7F8C8D" />
              <Text style={styles.actionButtonText}>Settings</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="help-circle-outline" size={20} color="#F39C12" />
              <Text style={styles.actionButtonText}>Help & Support</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* App Information */}
        <View style={styles.section}>
          <View style={styles.appInfo}>
            <View style={styles.appInfoHeader}>
              <Ionicons name="information-circle" size={24} color="#3498DB" />
              <Text style={styles.appInfoTitle}>Miner Safety App</Text>
            </View>
            <Text style={styles.appInfoText}>
              This app helps ensure your safety while working underground. 
              Use the SOS feature for emergencies and always follow safety protocols.
            </Text>
          </View>
        </View>

        {/* Logout Button */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Ionicons name="log-out-outline" size={20} color="#E74C3C" />
            <Text style={styles.logoutButtonText}>Logout</Text>
          </TouchableOpacity>
        </View>

        {/* App Version */}
        <View style={styles.versionContainer}>
          <Text style={styles.versionText}>CoalMine Pro v1.0.0 - Miner Edition</Text>
          <Text style={styles.versionSubtext}>Safety First, Always</Text>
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
  editButton: {
    padding: 8,
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 8,
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: 16,
    position: 'relative',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E74C3C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  statusIndicator: {
    position: 'absolute',
    bottom: 4,
    right: -4,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#27AE60',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  profileInfo: {
    alignItems: 'center',
    marginBottom: 20,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 4,
  },
  userRole: {
    fontSize: 16,
    fontWeight: '600',
    color: '#E74C3C',
    marginBottom: 2,
  },
  userDepartment: {
    fontSize: 14,
    color: '#7F8C8D',
  },
  profileDetails: {
    gap: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  detailText: {
    fontSize: 14,
    color: '#2C3E50',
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
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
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
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#7F8C8D',
    textAlign: 'center',
  },
  emergencyCard: {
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
  emergencyIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#E74C3C20',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  emergencyInfo: {
    flex: 1,
  },
  emergencyName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 2,
  },
  emergencyRelation: {
    fontSize: 14,
    color: '#7F8C8D',
    marginBottom: 2,
  },
  emergencyPhone: {
    fontSize: 14,
    color: '#E74C3C',
    fontWeight: '500',
  },
  certificationsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  certificationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#27AE60',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 6,
  },
  certificationText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  contactCard: {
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
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    gap: 12,
  },
  contactText: {
    fontSize: 14,
    color: '#2C3E50',
  },
  quickActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionButton: {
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
  actionButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#2C3E50',
    marginTop: 8,
    textAlign: 'center',
  },
  appInfo: {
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
  appInfoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  appInfoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#3498DB',
    marginLeft: 12,
  },
  appInfoText: {
    fontSize: 14,
    color: '#7F8C8D',
    lineHeight: 20,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
    borderWidth: 1,
    borderColor: '#E74C3C',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  logoutButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#E74C3C',
  },
  versionContainer: {
    alignItems: 'center',
    paddingVertical: 20,
    paddingBottom: 40,
  },
  versionText: {
    fontSize: 14,
    color: '#95A5A6',
    marginBottom: 4,
  },
  versionSubtext: {
    fontSize: 12,
    color: '#BDC3C7',
  },
});
