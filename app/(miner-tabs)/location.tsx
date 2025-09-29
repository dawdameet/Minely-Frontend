import React, { useState, useEffect } from 'react';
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

export default function LocationScreen() {
  const [currentLocation, setCurrentLocation] = useState({
    zone: 'Tunnel B-7',
    level: 'Underground Level 2',
    coordinates: '25.2048° N, 85.5194° E',
    depth: '150 meters',
    lastUpdate: new Date().toLocaleTimeString(),
  });

  const [locationHistory] = useState([
    {
      id: 1,
      zone: 'Tunnel B-7',
      level: 'Underground Level 2',
      timestamp: '10:30 AM',
      duration: '2h 15m',
      status: 'Current',
    },
    {
      id: 2,
      zone: 'Equipment Bay 2',
      level: 'Ground Level',
      timestamp: '08:15 AM',
      duration: '2h 15m',
      status: 'Completed',
    },
    {
      id: 3,
      zone: 'Safety Briefing Room',
      level: 'Ground Level',
      timestamp: '06:00 AM',
      duration: '2h 15m',
      status: 'Completed',
    },
  ]);

  const [emergencyExits] = useState([
    {
      id: 1,
      name: 'Emergency Exit A',
      distance: '50 meters',
      direction: 'North-East',
      estimatedTime: '2 minutes',
      status: 'Clear',
    },
    {
      id: 2,
      name: 'Emergency Exit B',
      distance: '120 meters',
      direction: 'South-West',
      estimatedTime: '4 minutes',
      status: 'Clear',
    },
    {
      id: 3,
      name: 'Main Shaft Elevator',
      distance: '200 meters',
      direction: 'West',
      estimatedTime: '6 minutes',
      status: 'Operational',
    },
  ]);

  // Simulate location updates
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentLocation(prev => ({
        ...prev,
        lastUpdate: new Date().toLocaleTimeString(),
      }));
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const handleUpdateLocation = () => {
    Alert.alert(
      'Update Location',
      'Manually update your current location?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Update', 
          onPress: () => {
            setCurrentLocation(prev => ({
              ...prev,
              lastUpdate: new Date().toLocaleTimeString(),
            }));
            Alert.alert('Success', 'Location updated successfully!');
          }
        },
      ]
    );
  };

  const handleEmergencyExit = (exit: any) => {
    Alert.alert(
      'Emergency Exit Route',
      `Navigate to ${exit.name}?\n\nDistance: ${exit.distance}\nDirection: ${exit.direction}\nEstimated Time: ${exit.estimatedTime}`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Navigate', onPress: () => console.log('Navigation started to', exit.name) },
      ]
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Current':
        return '#27AE60';
      case 'Clear':
        return '#27AE60';
      case 'Operational':
        return '#3498DB';
      case 'Completed':
        return '#95A5A6';
      default:
        return '#7F8C8D';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Current':
        return 'radio-button-on';
      case 'Clear':
        return 'checkmark-circle';
      case 'Operational':
        return 'arrow-up-circle';
      case 'Completed':
        return 'checkmark';
      default:
        return 'help-circle';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Location Tracking</Text>
          <TouchableOpacity style={styles.updateButton} onPress={handleUpdateLocation}>
            <Ionicons name="refresh" size={24} color="#3498DB" />
          </TouchableOpacity>
        </View>

        {/* Current Location Card */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Current Location</Text>
          <View style={styles.locationCard}>
            <View style={styles.locationHeader}>
              <View style={styles.locationIcon}>
                <Ionicons name="location" size={24} color="#E74C3C" />
              </View>
              <View style={styles.locationInfo}>
                <Text style={styles.locationZone}>{currentLocation.zone}</Text>
                <Text style={styles.locationLevel}>{currentLocation.level}</Text>
              </View>
              <View style={styles.statusBadge}>
                <Ionicons name="radio-button-on" size={16} color="#27AE60" />
                <Text style={styles.statusText}>Active</Text>
              </View>
            </View>
            
            <View style={styles.locationDetails}>
              <View style={styles.detailRow}>
                <Ionicons name="navigate" size={16} color="#7F8C8D" />
                <Text style={styles.detailText}>Coordinates: {currentLocation.coordinates}</Text>
              </View>
              <View style={styles.detailRow}>
                <Ionicons name="arrow-down" size={16} color="#7F8C8D" />
                <Text style={styles.detailText}>Depth: {currentLocation.depth}</Text>
              </View>
              <View style={styles.detailRow}>
                <Ionicons name="time" size={16} color="#7F8C8D" />
                <Text style={styles.detailText}>Last Update: {currentLocation.lastUpdate}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Emergency Exits */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Nearest Emergency Exits</Text>
          <View style={styles.exitsList}>
            {emergencyExits.map((exit) => (
              <TouchableOpacity
                key={exit.id}
                style={styles.exitCard}
                onPress={() => handleEmergencyExit(exit)}
              >
                <View style={styles.exitHeader}>
                  <View style={styles.exitIcon}>
                    <Ionicons name="exit" size={20} color="#E74C3C" />
                  </View>
                  <View style={styles.exitInfo}>
                    <Text style={styles.exitName}>{exit.name}</Text>
                    <Text style={styles.exitDistance}>{exit.distance} • {exit.direction}</Text>
                  </View>
                  <View style={[styles.exitStatus, { backgroundColor: getStatusColor(exit.status) + '20' }]}>
                    <Ionicons
                      name={getStatusIcon(exit.status)}
                      size={14}
                      color={getStatusColor(exit.status)}
                    />
                    <Text style={[styles.exitStatusText, { color: getStatusColor(exit.status) }]}>
                      {exit.status}
                    </Text>
                  </View>
                </View>
                <Text style={styles.exitTime}>Estimated time: {exit.estimatedTime}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Location History */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Location History (Today)</Text>
          <View style={styles.historyList}>
            {locationHistory.map((location) => (
              <View key={location.id} style={styles.historyItem}>
                <View style={styles.historyTimeline}>
                  <View
                    style={[
                      styles.timelineDot,
                      { backgroundColor: getStatusColor(location.status) }
                    ]}
                  />
                  {location.id !== locationHistory.length && (
                    <View style={styles.timelineLine} />
                  )}
                </View>
                <View style={styles.historyContent}>
                  <View style={styles.historyHeader}>
                    <Text style={styles.historyZone}>{location.zone}</Text>
                    <Text style={styles.historyTime}>{location.timestamp}</Text>
                  </View>
                  <Text style={styles.historyLevel}>{location.level}</Text>
                  <View style={styles.historyFooter}>
                    <Text style={styles.historyDuration}>Duration: {location.duration}</Text>
                    <View style={[styles.historyStatus, { backgroundColor: getStatusColor(location.status) + '20' }]}>
                      <Text style={[styles.historyStatusText, { color: getStatusColor(location.status) }]}>
                        {location.status}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Safety Information */}
        <View style={styles.section}>
          <View style={styles.safetyInfo}>
            <View style={styles.safetyHeader}>
              <Ionicons name="information-circle" size={24} color="#3498DB" />
              <Text style={styles.safetyTitle}>Location Safety</Text>
            </View>
            <Text style={styles.safetyText}>
              Your location is automatically tracked for safety purposes. In case of emergency, 
              rescue teams can locate you quickly. Always keep your device with you.
            </Text>
            <View style={styles.safetyFeatures}>
              <View style={styles.safetyFeature}>
                <Ionicons name="shield-checkmark" size={16} color="#27AE60" />
                <Text style={styles.safetyFeatureText}>Real-time tracking</Text>
              </View>
              <View style={styles.safetyFeature}>
                <Ionicons name="people" size={16} color="#27AE60" />
                <Text style={styles.safetyFeatureText}>Emergency response</Text>
              </View>
              <View style={styles.safetyFeature}>
                <Ionicons name="lock-closed" size={16} color="#27AE60" />
                <Text style={styles.safetyFeatureText}>Secure & private</Text>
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
  updateButton: {
    padding: 8,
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
  locationCard: {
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
  locationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  locationIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#E74C3C20',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  locationInfo: {
    flex: 1,
  },
  locationZone: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 4,
  },
  locationLevel: {
    fontSize: 14,
    color: '#7F8C8D',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#27AE6020',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#27AE60',
  },
  locationDetails: {
    gap: 8,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detailText: {
    fontSize: 14,
    color: '#7F8C8D',
  },
  exitsList: {
    gap: 12,
  },
  exitCard: {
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
  exitHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  exitIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#E74C3C20',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  exitInfo: {
    flex: 1,
  },
  exitName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 2,
  },
  exitDistance: {
    fontSize: 14,
    color: '#7F8C8D',
  },
  exitStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  exitStatusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  exitTime: {
    fontSize: 12,
    color: '#95A5A6',
    fontStyle: 'italic',
  },
  historyList: {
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
  historyItem: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  historyTimeline: {
    alignItems: 'center',
    marginRight: 16,
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginBottom: 8,
  },
  timelineLine: {
    width: 2,
    flex: 1,
    backgroundColor: '#E9ECEF',
  },
  historyContent: {
    flex: 1,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  historyZone: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
  },
  historyTime: {
    fontSize: 12,
    color: '#95A5A6',
  },
  historyLevel: {
    fontSize: 14,
    color: '#7F8C8D',
    marginBottom: 8,
  },
  historyFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  historyDuration: {
    fontSize: 12,
    color: '#95A5A6',
  },
  historyStatus: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  historyStatusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  safetyInfo: {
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
  safetyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  safetyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#3498DB',
    marginLeft: 12,
  },
  safetyText: {
    fontSize: 14,
    color: '#7F8C8D',
    lineHeight: 20,
    marginBottom: 16,
  },
  safetyFeatures: {
    gap: 8,
  },
  safetyFeature: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  safetyFeatureText: {
    fontSize: 14,
    color: '#27AE60',
    fontWeight: '500',
  },
});
