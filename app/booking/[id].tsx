import DatePicker from '@/components/DatePicker';
import TimeSlotPicker from '@/components/TimeSlotPicker';
import { venues } from '@/constants/venues';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function BookingScreen() {
  const { id } = useLocalSearchParams();
  const venue = venues.find((v) => v.id === id);

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedSlot, setSelectedSlot] = useState<'morning' | 'afternoon' | 'evening'>('morning');
  const [selectedTime, setSelectedTime] = useState('08:00 AM');
  const [selectedCourt, setSelectedCourt] = useState('Court 1');
  const [playersCount, setPlayersCount] = useState(5);

  if (!venue) return null;

  const handleBooking = () => {
    Alert.alert(
      'Booking Confirmed! 🎉',
      `Your slot at ${venue.name} for ${selectedDate.toLocaleDateString()} at ${selectedTime} has been confirmed.`,
      [{ text: 'OK', onPress: () => router.push('/(tabs)/bookings') }]
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#1E293B" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{venue.name}</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.content}>
        {/* Date Selection - Using DatePicker Component */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Date</Text>
          <DatePicker selectedDate={selectedDate} onDateSelect={setSelectedDate} />
        </View>

        {/* Time Slot - Using TimeSlotPicker Component */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Time</Text>
          <TimeSlotPicker
            selectedSlot={selectedSlot}
            onSlotSelect={setSelectedSlot}
            selectedTime={selectedTime}
            onTimeSelect={setSelectedTime}
          />
        </View>

        {/* Players Count */}
        <View style={styles.section}>
          <View style={styles.rowSpaced}>
            <View style={styles.iconRow}>
              <Ionicons name="people" size={20} color="#2DD4BF" />
              <Text style={styles.sectionTitle}>Evening</Text>
            </View>
            <View style={styles.counter}>
              <TouchableOpacity
                style={styles.counterButton}
                onPress={() => playersCount > 1 && setPlayersCount(playersCount - 1)}
              >
                <Text style={styles.counterText}>−</Text>
              </TouchableOpacity>
              <Text style={styles.counterValue}>{playersCount}</Text>
              <TouchableOpacity
                style={styles.counterButton}
                onPress={() => setPlayersCount(playersCount + 1)}
              >
                <Text style={styles.counterText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={[styles.rowSpaced, { marginTop: 16 }]}>
            <View style={styles.iconRow}>
              <Ionicons name="moon" size={20} color="#2DD4BF" />
              <Text style={styles.sectionTitle}>Twilight</Text>
            </View>
            <View style={styles.counter}>
              <TouchableOpacity style={styles.counterButton}>
                <Text style={styles.counterText}>−</Text>
              </TouchableOpacity>
              <Text style={styles.counterValue}>1</Text>
              <TouchableOpacity style={styles.counterButton}>
                <Text style={styles.counterText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Court Selection */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Cricket Court</Text>
          <View style={styles.courtButtons}>
            {['Court 1', 'Court 2', 'Court 3'].map((court) => (
              <TouchableOpacity
                key={court}
                style={[
                  styles.courtButton,
                  selectedCourt === court && styles.courtButtonSelected,
                ]}
                onPress={() => setSelectedCourt(court)}
              >
                <Text
                  style={[
                    styles.courtButtonText,
                    selectedCourt === court && styles.courtButtonTextSelected,
                  ]}
                >
                  {court}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Players Count Selector */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Players Count</Text>
          <View style={styles.counter}>
            <TouchableOpacity
              style={styles.counterButton}
              onPress={() => playersCount > 1 && setPlayersCount(playersCount - 1)}
            >
              <Text style={styles.counterText}>−</Text>
            </TouchableOpacity>
            <Text style={styles.counterValue}>{playersCount} Players</Text>
            <TouchableOpacity
              style={styles.counterButton}
              onPress={() => setPlayersCount(playersCount + 1)}
            >
              <Text style={styles.counterText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Bar */}
      <View style={styles.bottomBar}>
        <View style={styles.priceContainer}>
          <Text style={styles.price}>₹{venue.pricePerHour * playersCount}</Text>
          <Text style={styles.priceLabel}>Total price</Text>
        </View>
        <TouchableOpacity style={styles.nextButton} onPress={handleBooking}>
          <Text style={styles.nextButtonText}>Next</Text>
          <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 12,
  },
  rowSpaced: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  counter: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    paddingHorizontal: 4,
  },
  counterButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  counterText: {
    fontSize: 20,
    fontWeight: '500',
    color: '#64748B',
  },
  counterValue: {
    paddingHorizontal: 16,
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
  },
  courtButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  courtButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  courtButtonSelected: {
    backgroundColor: '#E0F2F1',
    borderColor: '#2DD4BF',
  },
  courtButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#64748B',
  },
  courtButtonTextSelected: {
    color: '#0F766E',
    fontWeight: '600',
  },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  priceContainer: {
    flex: 1,
  },
  price: {
    fontSize: 22,
    fontWeight: '700',
    color: '#2DD4BF',
  },
  priceLabel: {
    fontSize: 12,
    color: '#64748B',
  },
  nextButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2DD4BF',
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#2DD4BF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  nextButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
    marginRight: 6,
  },
});
