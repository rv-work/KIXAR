import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface TimeSlotPickerProps {
  selectedSlot: 'morning' | 'afternoon' | 'evening';
  onSlotSelect: (slot: 'morning' | 'afternoon' | 'evening') => void;
  selectedTime: string;
  onTimeSelect: (time: string) => void;
}

const timeSlots = {
  morning: ['08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM'],
  afternoon: ['12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM'],
  evening: ['04:00 PM', '05:00 PM', '06:00 PM', '07:00 PM'],
};

export default function TimeSlotPicker({
  selectedSlot,
  onSlotSelect,
  selectedTime,
  onTimeSelect,
}: TimeSlotPickerProps) {
  return (
    <View style={styles.container}>
      {/* Slot Buttons */}
      <View style={styles.slotButtons}>
        {(['morning', 'afternoon', 'evening'] as const).map((slot) => (
          <TouchableOpacity
            key={slot}
            style={[
              styles.slotButton,
              selectedSlot === slot && styles.slotButtonSelected,
            ]}
            onPress={() => {
              onSlotSelect(slot);
              onTimeSelect(timeSlots[slot][0]);
            }}
          >
            <Ionicons
              name={
                slot === 'morning'
                  ? 'sunny'
                  : slot === 'afternoon'
                    ? 'partly-sunny'
                    : 'moon'
              }
              size={18}
              color={selectedSlot === slot ? '#FFFFFF' : '#64748B'}
            />
            <Text
              style={[
                styles.slotButtonText,
                selectedSlot === slot && styles.slotButtonTextSelected,
              ]}
            >
              {slot.charAt(0).toUpperCase() + slot.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Time Picker */}
      <View style={styles.timeSlider}>
        {timeSlots[selectedSlot].map((time) => (
          <TouchableOpacity
            key={time}
            style={[
              styles.timeButton,
              selectedTime === time && styles.timeButtonSelected,
            ]}
            onPress={() => onTimeSelect(time)}
          >
            <Text
              style={[
                styles.timeText,
                selectedTime === time && styles.timeTextSelected,
              ]}
            >
              {time}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  slotButtons: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  slotButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  slotButtonSelected: {
    backgroundColor: '#1E293B',
    borderColor: '#1E293B',
  },
  slotButtonText: {
    marginLeft: 6,
    fontSize: 13,
    fontWeight: '500',
    color: '#64748B',
  },
  slotButtonTextSelected: {
    color: '#FFFFFF',
  },
  timeSlider: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 16,
  },
  timeButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#F8FAFC',
  },
  timeButtonSelected: {
    backgroundColor: '#1E293B',
  },
  timeText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#64748B',
  },
  timeTextSelected: {
    color: '#FFFFFF',
  },
});
