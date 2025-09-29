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
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ShiftLogCard, { ShiftLog } from '@/components/ShiftLogCard';

export default function ShiftLogsScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<'All' | ShiftLog['status']>('All');

  // Sample data
  const shiftLogs: ShiftLog[] = [
    {
      id: '1',
      shiftType: 'Morning',
      date: '2024-12-29',
      time: '06:00 - 14:00',
      supervisor: 'John Smith',
      status: 'Completed',
      tasksCompleted: 12,
      totalTasks: 12,
      hazardsReported: 0,
      coalProduced: 450,
      equipment: ['Excavator EX-001', 'Truck TR-045', 'Conveyor CV-12'],
      notes: 'All operations completed successfully. Equipment performance optimal.',
    },
    {
      id: '2',
      shiftType: 'Afternoon',
      date: '2024-12-29',
      time: '14:00 - 22:00',
      supervisor: 'Sarah Johnson',
      status: 'In Progress',
      tasksCompleted: 8,
      totalTasks: 15,
      hazardsReported: 1,
      coalProduced: 320,
      equipment: ['Excavator EX-002', 'Truck TR-046', 'Drill DR-08'],
      notes: 'Minor hydraulic leak detected in EX-002. Maintenance scheduled.',
    },
    {
      id: '3',
      shiftType: 'Night',
      date: '2024-12-28',
      time: '22:00 - 06:00',
      supervisor: 'Mike Wilson',
      status: 'Issues',
      tasksCompleted: 6,
      totalTasks: 10,
      hazardsReported: 2,
      coalProduced: 280,
      equipment: ['Excavator EX-003', 'Truck TR-047'],
      notes: 'Weather conditions affected operations. Two safety incidents reported and resolved.',
    },
    {
      id: '4',
      shiftType: 'Morning',
      date: '2024-12-28',
      time: '06:00 - 14:00',
      supervisor: 'David Brown',
      status: 'Completed',
      tasksCompleted: 14,
      totalTasks: 14,
      hazardsReported: 0,
      coalProduced: 520,
      equipment: ['Excavator EX-001', 'Truck TR-045', 'Truck TR-048', 'Conveyor CV-12'],
      notes: 'Excellent productivity. New safety protocols implemented successfully.',
    },
    {
      id: '5',
      shiftType: 'Afternoon',
      date: '2024-12-27',
      time: '14:00 - 22:00',
      supervisor: 'Lisa Anderson',
      status: 'Pending',
      tasksCompleted: 0,
      totalTasks: 12,
      hazardsReported: 0,
      coalProduced: 0,
      equipment: ['Excavator EX-004', 'Truck TR-049'],
      notes: 'Shift handover pending. Equipment inspection in progress.',
    },
  ];

  const statusFilters: Array<'All' | ShiftLog['status']> = [
    'All',
    'Completed',
    'In Progress',
    'Pending',
    'Issues',
  ];

  const filteredLogs = shiftLogs.filter((log) => {
    const matchesSearch = log.supervisor.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         log.shiftType.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         log.date.includes(searchQuery);
    const matchesStatus = filterStatus === 'All' || log.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleLogPress = (log: ShiftLog) => {
    Alert.alert(
      'Shift Log Details',
      `${log.shiftType} Shift - ${log.date}\nSupervisor: ${log.supervisor}\nStatus: ${log.status}`,
      [
        { text: 'View Details', onPress: () => console.log('View details for', log.id) },
        { text: 'Edit', onPress: () => console.log('Edit log', log.id) },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const handleNewShiftLog = () => {
    Alert.alert(
      'New Shift Log',
      'Start a new shift handover log?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Start', onPress: () => console.log('Starting new shift log') },
      ]
    );
  };

  const getStatusColor = (status: ShiftLog['status']) => {
    switch (status) {
      case 'Completed':
        return '#27AE60';
      case 'In Progress':
        return '#3498DB';
      case 'Pending':
        return '#F39C12';
      case 'Issues':
        return '#E74C3C';
      default:
        return '#95A5A6';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Shift Logs</Text>
        <TouchableOpacity style={styles.newLogButton} onPress={handleNewShiftLog}>
          <Ionicons name="add" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color="#7F8C8D" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by supervisor, shift type, or date..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color="#7F8C8D" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Status Filters */}
      <View style={styles.filtersContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {statusFilters.map((status) => (
            <TouchableOpacity
              key={status}
              style={[
                styles.filterChip,
                filterStatus === status && styles.activeFilterChip,
                status !== 'All' && { borderColor: getStatusColor(status as ShiftLog['status']) },
                filterStatus === status && status !== 'All' && {
                  backgroundColor: getStatusColor(status as ShiftLog['status']) + '20',
                },
              ]}
              onPress={() => setFilterStatus(status)}
            >
              <Text
                style={[
                  styles.filterChipText,
                  filterStatus === status && styles.activeFilterChipText,
                  filterStatus === status && status !== 'All' && {
                    color: getStatusColor(status as ShiftLog['status']),
                  },
                ]}
              >
                {status}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Summary Stats */}
      <View style={styles.summaryContainer}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryValue}>{filteredLogs.length}</Text>
          <Text style={styles.summaryLabel}>Total Logs</Text>
        </View>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryValue}>
            {filteredLogs.reduce((sum, log) => sum + log.coalProduced, 0)}T
          </Text>
          <Text style={styles.summaryLabel}>Coal Produced</Text>
        </View>
        <View style={styles.summaryCard}>
          <Text style={[
            styles.summaryValue,
            { color: filteredLogs.reduce((sum, log) => sum + log.hazardsReported, 0) > 0 ? '#E74C3C' : '#27AE60' }
          ]}>
            {filteredLogs.reduce((sum, log) => sum + log.hazardsReported, 0)}
          </Text>
          <Text style={styles.summaryLabel}>Hazards</Text>
        </View>
      </View>

      {/* Shift Logs List */}
      <ScrollView style={styles.logsContainer} showsVerticalScrollIndicator={false}>
        {filteredLogs.length > 0 ? (
          filteredLogs.map((log) => (
            <ShiftLogCard
              key={log.id}
              shiftLog={log}
              onPress={() => handleLogPress(log)}
            />
          ))
        ) : (
          <View style={styles.emptyState}>
            <Ionicons name="clipboard-outline" size={64} color="#BDC3C7" />
            <Text style={styles.emptyStateTitle}>No Shift Logs Found</Text>
            <Text style={styles.emptyStateDescription}>
              {searchQuery || filterStatus !== 'All'
                ? 'Try adjusting your search or filter criteria'
                : 'Start by creating your first shift log'}
            </Text>
            {!searchQuery && filterStatus === 'All' && (
              <TouchableOpacity style={styles.emptyStateButton} onPress={handleNewShiftLog}>
                <Text style={styles.emptyStateButtonText}>Create First Log</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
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
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2C3E50',
  },
  newLogButton: {
    backgroundColor: '#FF6B35',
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
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: '#2C3E50',
  },
  filtersContainer: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E9ECEF',
    backgroundColor: '#FFFFFF',
    marginRight: 8,
  },
  activeFilterChip: {
    backgroundColor: '#FF6B35',
    borderColor: '#FF6B35',
  },
  filterChipText: {
    fontSize: 14,
    color: '#7F8C8D',
    fontWeight: '500',
  },
  activeFilterChipText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  summaryContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 16,
    gap: 12,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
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
  summaryValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 4,
  },
  summaryLabel: {
    fontSize: 12,
    color: '#7F8C8D',
    textAlign: 'center',
  },
  logsContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyStateTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateDescription: {
    fontSize: 16,
    color: '#7F8C8D',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 24,
  },
  emptyStateButton: {
    backgroundColor: '#FF6B35',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  emptyStateButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
