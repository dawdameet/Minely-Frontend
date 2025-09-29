import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  Switch,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

interface UserProfile {
  name: string;
  employeeId: string;
  role: string;
  department: string;
  email: string;
  phone: string;
  joinDate: string;
  certifications: string[];
}

interface SettingItem {
  id: string;
  title: string;
  description?: string;
  icon: string;
  type: 'toggle' | 'navigation' | 'action';
  value?: boolean;
  onPress?: () => void;
  onToggle?: (value: boolean) => void;
}

export default function ProfileScreen() {
  const [user] = useState<UserProfile>({
    name: 'John Smith',
    employeeId: 'EMP-2024-001',
    role: 'Senior Supervisor',
    department: 'Mining Operations',
    email: 'john.smith@coalmine.com',
    phone: '+91 98765 43210',
    joinDate: '2022-03-15',
    certifications: ['Mine Safety Certificate', 'DGMS Compliance', 'Emergency Response'],
  });

  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [autoSync, setAutoSync] = useState(true);
  const [biometric, setBiometric] = useState(false);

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

  const handleEditProfile = () => {
    Alert.alert('Edit Profile', 'Profile editing functionality will be implemented here.');
  };

  const handleChangePassword = () => {
    Alert.alert('Change Password', 'Password change functionality will be implemented here.');
  };

  const handleERPIntegration = () => {
    Alert.alert('ERP Integration', 'ERP system integration settings will be configured here.');
  };

  const handleDataExport = () => {
    Alert.alert('Data Export', 'Export your data in various formats.');
  };

  const handleSupport = () => {
    Alert.alert('Support', 'Contact support team for assistance.');
  };

  const handleAbout = () => {
    Alert.alert(
      'About CoalMine Pro',
      'Version 1.0.0\n\nCoal Mine Productivity and Safety Management System\n\nDeveloped for DGMS compliance and enhanced mining operations.',
      [{ text: 'OK' }]
    );
  };

  const settingsData: SettingItem[] = [
    {
      id: '1',
      title: 'Push Notifications',
      description: 'Receive alerts for safety incidents and shift updates',
      icon: 'notifications-outline',
      type: 'toggle',
      value: notifications,
      onToggle: setNotifications,
    },
    {
      id: '2',
      title: 'Dark Mode',
      description: 'Switch to dark theme',
      icon: 'moon-outline',
      type: 'toggle',
      value: darkMode,
      onToggle: setDarkMode,
    },
    {
      id: '3',
      title: 'Auto Sync',
      description: 'Automatically sync data when connected',
      icon: 'sync-outline',
      type: 'toggle',
      value: autoSync,
      onToggle: setAutoSync,
    },
    {
      id: '4',
      title: 'Biometric Login',
      description: 'Use fingerprint or face recognition',
      icon: 'finger-print-outline',
      type: 'toggle',
      value: biometric,
      onToggle: setBiometric,
    },
    {
      id: '5',
      title: 'Change Password',
      description: 'Update your account password',
      icon: 'lock-closed-outline',
      type: 'navigation',
      onPress: handleChangePassword,
    },
    {
      id: '6',
      title: 'ERP Integration',
      description: 'Configure ERP system connection',
      icon: 'link-outline',
      type: 'navigation',
      onPress: handleERPIntegration,
    },
    {
      id: '7',
      title: 'Data Export',
      description: 'Export your data and reports',
      icon: 'download-outline',
      type: 'navigation',
      onPress: handleDataExport,
    },
    {
      id: '8',
      title: 'Support',
      description: 'Get help and contact support',
      icon: 'help-circle-outline',
      type: 'navigation',
      onPress: handleSupport,
    },
    {
      id: '9',
      title: 'About',
      description: 'App version and information',
      icon: 'information-circle-outline',
      type: 'navigation',
      onPress: handleAbout,
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Profile</Text>
          <TouchableOpacity style={styles.editButton} onPress={handleEditProfile}>
            <Ionicons name="create-outline" size={24} color="#FF6B35" />
          </TouchableOpacity>
        </View>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {user.name.split(' ').map(n => n[0]).join('')}
              </Text>
            </View>
            <View style={styles.statusIndicator} />
          </View>
          
          <View style={styles.profileInfo}>
            <Text style={styles.userName}>{user.name}</Text>
            <Text style={styles.userRole}>{user.role}</Text>
            <Text style={styles.userDepartment}>{user.department}</Text>
          </View>

          <View style={styles.profileDetails}>
            <View style={styles.detailRow}>
              <Ionicons name="id-card-outline" size={16} color="#7F8C8D" />
              <Text style={styles.detailText}>ID: {user.employeeId}</Text>
            </View>
            <View style={styles.detailRow}>
              <Ionicons name="mail-outline" size={16} color="#7F8C8D" />
              <Text style={styles.detailText}>{user.email}</Text>
            </View>
            <View style={styles.detailRow}>
              <Ionicons name="call-outline" size={16} color="#7F8C8D" />
              <Text style={styles.detailText}>{user.phone}</Text>
            </View>
            <View style={styles.detailRow}>
              <Ionicons name="calendar-outline" size={16} color="#7F8C8D" />
              <Text style={styles.detailText}>Joined: {user.joinDate}</Text>
            </View>
          </View>
        </View>

        {/* Certifications */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Certifications</Text>
          <View style={styles.certificationsContainer}>
            {user.certifications.map((cert, index) => (
              <View key={index} style={styles.certificationBadge}>
                <Ionicons name="ribbon-outline" size={16} color="#27AE60" />
                <Text style={styles.certificationText}>{cert}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Quick Stats */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Stats</Text>
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>156</Text>
              <Text style={styles.statLabel}>Shifts Supervised</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>45</Text>
              <Text style={styles.statLabel}>Days Safe</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>98%</Text>
              <Text style={styles.statLabel}>Compliance Rate</Text>
            </View>
          </View>
        </View>

        {/* Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Settings</Text>
          <View style={styles.settingsContainer}>
            {settingsData.map((setting) => (
              <View key={setting.id} style={styles.settingItem}>
                <View style={styles.settingLeft}>
                  <View style={styles.settingIcon}>
                    <Ionicons name={setting.icon as any} size={20} color="#7F8C8D" />
                  </View>
                  <View style={styles.settingContent}>
                    <Text style={styles.settingTitle}>{setting.title}</Text>
                    {setting.description && (
                      <Text style={styles.settingDescription}>{setting.description}</Text>
                    )}
                  </View>
                </View>
                
                <View style={styles.settingRight}>
                  {setting.type === 'toggle' && (
                    <Switch
                      value={setting.value}
                      onValueChange={setting.onToggle}
                      trackColor={{ false: '#E9ECEF', true: '#FF6B35' }}
                      thumbColor={setting.value ? '#FFFFFF' : '#FFFFFF'}
                    />
                  )}
                  {setting.type === 'navigation' && (
                    <TouchableOpacity onPress={setting.onPress}>
                      <Ionicons name="chevron-forward" size={20} color="#BDC3C7" />
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            ))}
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
          <Text style={styles.versionText}>CoalMine Pro v1.0.0</Text>
          <Text style={styles.versionSubtext}>DGMS Compliant Mining Solution</Text>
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
    backgroundColor: '#FF6B35',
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
    color: '#FF6B35',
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
  statsContainer: {
    flexDirection: 'row',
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
  statItem: {
    flex: 1,
    alignItems: 'center',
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
  settingsContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F8F9FA',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 12,
    color: '#7F8C8D',
  },
  settingRight: {
    marginLeft: 12,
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
