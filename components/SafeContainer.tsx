import React from 'react';
import { SafeAreaView, StyleSheet, ViewStyle } from 'react-native';

interface SafeContainerProps {
  children: React.ReactNode;
  style?: ViewStyle;
  backgroundColor?: string;
}

export default function SafeContainer({ 
  children, 
  style, 
  backgroundColor = '#F8F9FA' 
}: SafeContainerProps) {
  return (
    <SafeAreaView style={[
      styles.container, 
      { backgroundColor }, 
      style
    ]}>
      {children}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 10,
    paddingBottom: 10,
  },
});
