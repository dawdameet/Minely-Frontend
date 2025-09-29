import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export interface ShiftLog {
  id: string;
  shiftType: 'Morning' | 'Afternoon' | 'Night';
  date: string;
  time: string;
  supervisor: string;
  status: 'Completed' | 'In Progress' | 'Pending' | 'Issues';
  tasksCompleted: number;
  totalTasks: number;
  hazardsReported: number;
  coalProduced: number; // in tonnes
  equipment: string[];
  notes?: string;
}

interface ShiftLogCardProps {
  shiftLog: ShiftLog;
  onPress?: () => void;
  style?: ViewStyle;
}

export default function ShiftLogCard({ shiftLog, onPress, style }: ShiftLogCardProps) {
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

  const getStatusIcon = (status: ShiftLog['status']) => {
    switch (status) {
      case 'Completed':
        return 'checkmark-circle';
      case 'In Progress':
        return 'time';
      case 'Pending':
        return 'hourglass';
      case 'Issues':
        return 'warning';
      default:
        return 'help-circle';
    }
  };

  const getShiftIcon = (shiftType: ShiftLog['shiftType']) => {
    switch (shiftType) {
      case 'Morning':
        return 'sunny';
      case 'Afternoon':
        return 'partly-sunny';
      case 'Night':
        return 'moon';
      default:
        return 'time';
    }
  };

  const taskProgress = (shiftLog.tasksCompleted / shiftLog.totalTasks) * 100;

  return (
    <TouchableOpacity
      style={[styles.container, style]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.header}>
        <View style={styles.shiftInfo}>
          <View style={styles.shiftTypeContainer}>
            <Ionicons
              name={getShiftIcon(shiftLog.shiftType)}
              size={20}
              color="#FF6B35"
            />
            <Text style={styles.shiftType}>{shiftLog.shiftType} Shift</Text>
          </View>
          <Text style={styles.dateTime}>{shiftLog.date} • {shiftLog.time}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(shiftLog.status) + '20' }]}>
          <Ionicons
            name={getStatusIcon(shiftLog.status)}
            size={16}
            color={getStatusColor(shiftLog.status)}
          />
          <Text style={[styles.statusText, { color: getStatusColor(shiftLog.status) }]}>
            {shiftLog.status}
          </Text>
        </View>
      </View>

      <View style={styles.supervisorContainer}>
        <Ionicons name="person" size={16} color="#7F8C8D" />
        <Text style={styles.supervisor}>Supervisor: {shiftLog.supervisor}</Text>
      </View>

      <View style={styles.metricsContainer}>
        <View style={styles.metric}>
          <Text style={styles.metricValue}>{shiftLog.coalProduced}T</Text>
          <Text style={styles.metricLabel}>Coal Produced</Text>
        </View>
        <View style={styles.metric}>
          <Text style={styles.metricValue}>{shiftLog.tasksCompleted}/{shiftLog.totalTasks}</Text>
          <Text style={styles.metricLabel}>Tasks</Text>
        </View>
        <View style={styles.metric}>
          <Text style={[
            styles.metricValue,
            { color: shiftLog.hazardsReported > 0 ? '#E74C3C' : '#27AE60' }
          ]}>
            {shiftLog.hazardsReported}
          </Text>
          <Text style={styles.metricLabel}>Hazards</Text>
        </View>
      </View>

      <View style={styles.progressContainer}>
        <View style={styles.progressHeader}>
          <Text style={styles.progressLabel}>Task Progress</Text>
          <Text style={styles.progressPercentage}>{Math.round(taskProgress)}%</Text>
        </View>
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${taskProgress}%`,
                backgroundColor: taskProgress === 100 ? '#27AE60' : '#3498DB',
              },
            ]}
          />
        </View>
      </View>

      {shiftLog.equipment.length > 0 && (
        <View style={styles.equipmentContainer}>
          <Ionicons name="construct" size={16} color="#7F8C8D" />
          <Text style={styles.equipmentText}>
            Equipment: {shiftLog.equipment.slice(0, 2).join(', ')}
            {shiftLog.equipment.length > 2 && ` +${shiftLog.equipment.length - 2} more`}
          </Text>
        </View>
      )}

      {shiftLog.notes && (
        <View style={styles.notesContainer}>
          <Text style={styles.notes} numberOfLines={2}>
            {shiftLog.notes}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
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
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  shiftInfo: {
    flex: 1,
  },
  shiftTypeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  shiftType: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginLeft: 8,
  },
  dateTime: {
    fontSize: 14,
    color: '#7F8C8D',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  supervisorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  supervisor: {
    fontSize: 14,
    color: '#7F8C8D',
    marginLeft: 6,
  },
  metricsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
    paddingVertical: 12,
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
  },
  metric: {
    alignItems: 'center',
  },
  metricValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
  },
  metricLabel: {
    fontSize: 12,
    color: '#7F8C8D',
    marginTop: 2,
  },
  progressContainer: {
    marginBottom: 12,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  progressLabel: {
    fontSize: 14,
    color: '#7F8C8D',
  },
  progressPercentage: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2C3E50',
  },
  progressBar: {
    height: 6,
    backgroundColor: '#E9ECEF',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  equipmentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  equipmentText: {
    fontSize: 13,
    color: '#7F8C8D',
    marginLeft: 6,
    flex: 1,
  },
  notesContainer: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#E9ECEF',
  },
  notes: {
    fontSize: 13,
    color: '#7F8C8D',
    fontStyle: 'italic',
  },
});
