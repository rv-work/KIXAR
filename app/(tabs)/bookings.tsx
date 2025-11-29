import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Booking {
  id: string;
  venueId: string;
  venueName: string;
  venueImage: string;
  date: string;
  time: string;
  court: string;
  players: number;
  status: 'upcoming' | 'completed' | 'cancelled';
  price: number;
}

const mockBookings: Booking[] = [
  {
    id: '1',
    venueId: '1',
    venueName: 'Xciteplay Club',
    venueImage: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?w=800',
    date: '2025-11-28',
    time: '06:00 PM - 07:00 PM',
    court: 'Court 1',
    players: 5,
    status: 'upcoming',
    price: 6000,
  },
  {
    id: '2',
    venueId: '2',
    venueName: 'SportZone Arena',
    venueImage: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800',
    date: '2025-11-25',
    time: '05:00 PM - 06:00 PM',
    court: 'Court 2',
    players: 6,
    status: 'completed',
    price: 7200,
  },
  {
    id: '3',
    venueId: '1',
    venueName: 'Xciteplay Club',
    venueImage: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?w=800',
    date: '2025-11-22',
    time: '04:00 PM - 05:00 PM',
    court: 'Court 3',
    players: 4,
    status: 'cancelled',
    price: 4800,
  },
];

export default function BookingsScreen() {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'completed' | 'cancelled'>('upcoming');
  const [bookings, setBookings] = useState(mockBookings);

  const filteredBookings = bookings.filter((b) => b.status === activeTab);

  const handleCancelBooking = (bookingId: string) => {
    Alert.alert(
      'Cancel Booking',
      'Are you sure you want to cancel this booking?',
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Yes, Cancel',
          style: 'destructive',
          onPress: () => {
            setBookings((prev) =>
              prev.map((b) =>
                b.id === bookingId ? { ...b, status: 'cancelled' as const } : b
              )
            );
            Alert.alert('Success', 'Booking cancelled successfully');
          },
        },
      ]
    );
  };

  const handleReschedule = (bookingId: string) => {
    const booking = bookings.find((b) => b.id === bookingId);
    if (booking) {
      router.push(`/booking/${booking.venueId}`);
    }
  };

  const handleViewDetails = (venueId: string) => {
    router.push(`/venue/${venueId}`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming':
        return '#2DD4BF';
      case 'completed':
        return '#10B981';
      case 'cancelled':
        return '#EF4444';
      default:
        return '#64748B';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Bookings</Text>
        <Text style={styles.subtitle}>Track your venue reservations</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'upcoming' && styles.activeTab]}
          onPress={() => setActiveTab('upcoming')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'upcoming' && styles.activeTabText,
            ]}
          >
            Upcoming
          </Text>
          {activeTab === 'upcoming' && <View style={styles.tabIndicator} />}
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === 'completed' && styles.activeTab]}
          onPress={() => setActiveTab('completed')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'completed' && styles.activeTabText,
            ]}
          >
            Completed
          </Text>
          {activeTab === 'completed' && <View style={styles.tabIndicator} />}
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === 'cancelled' && styles.activeTab]}
          onPress={() => setActiveTab('cancelled')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'cancelled' && styles.activeTabText,
            ]}
          >
            Cancelled
          </Text>
          {activeTab === 'cancelled' && <View style={styles.tabIndicator} />}
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.content}>
        {filteredBookings.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons
              name={
                activeTab === 'upcoming'
                  ? 'calendar-outline'
                  : activeTab === 'completed'
                    ? 'checkmark-circle-outline'
                    : 'close-circle-outline'
              }
              size={64}
              color="#CBD5E1"
            />
            <Text style={styles.emptyTitle}>No {activeTab} bookings</Text>
            <Text style={styles.emptySubtitle}>
              {activeTab === 'upcoming'
                ? 'Book a venue to get started'
                : `You don't have any ${activeTab} bookings`}
            </Text>
            {activeTab === 'upcoming' && (
              <TouchableOpacity
                style={styles.browseButton}
                onPress={() => router.push('/(tabs)/')}
              >
                <Text style={styles.browseButtonText}>Browse Venues</Text>
              </TouchableOpacity>
            )}
          </View>
        ) : (
          <View style={styles.bookingsContainer}>
            {filteredBookings.map((booking) => (
              <View key={booking.id} style={styles.bookingCard}>
                <TouchableOpacity
                  onPress={() => handleViewDetails(booking.venueId)}
                  activeOpacity={0.7}
                >
                  <Image
                    source={{ uri: booking.venueImage }}
                    style={styles.bookingImage}
                  />
                </TouchableOpacity>

                <View style={styles.bookingInfo}>
                  <View style={styles.bookingHeader}>
                    <Text style={styles.venueName}>{booking.venueName}</Text>
                    <View
                      style={[
                        styles.statusBadge,
                        { backgroundColor: `${getStatusColor(booking.status)}15` },
                      ]}
                    >
                      <Text
                        style={[
                          styles.statusText,
                          { color: getStatusColor(booking.status) },
                        ]}
                      >
                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.detailsRow}>
                    <Ionicons name="calendar-outline" size={16} color="#64748B" />
                    <Text style={styles.detailText}>{formatDate(booking.date)}</Text>
                  </View>

                  <View style={styles.detailsRow}>
                    <Ionicons name="time-outline" size={16} color="#64748B" />
                    <Text style={styles.detailText}>{booking.time}</Text>
                  </View>

                  <View style={styles.detailsRow}>
                    <Ionicons name="basketball-outline" size={16} color="#64748B" />
                    <Text style={styles.detailText}>
                      {booking.court} • {booking.players} Players
                    </Text>
                  </View>

                  <View style={styles.priceRow}>
                    <Text style={styles.price}>₹{booking.price}</Text>
                    <Text style={styles.priceLabel}>Total Paid</Text>
                  </View>

                  {/* Action Buttons */}
                  {booking.status === 'upcoming' && (
                    <View style={styles.actionButtons}>
                      <TouchableOpacity
                        style={[styles.actionButton, styles.cancelButton]}
                        onPress={() => handleCancelBooking(booking.id)}
                      >
                        <Ionicons name="close-circle-outline" size={18} color="#EF4444" />
                        <Text style={styles.cancelButtonText}>Cancel</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={[styles.actionButton, styles.rescheduleButton]}
                        onPress={() => handleReschedule(booking.id)}
                      >
                        <Ionicons name="calendar-outline" size={18} color="#2DD4BF" />
                        <Text style={styles.rescheduleButtonText}>Reschedule</Text>
                      </TouchableOpacity>
                    </View>
                  )}

                  {booking.status === 'completed' && (
                    <TouchableOpacity
                      style={styles.reviewButton}
                      onPress={() => Alert.alert('Review', 'Review feature coming soon!')}
                    >
                      <Ionicons name="star-outline" size={18} color="#F59E0B" />
                      <Text style={styles.reviewButtonText}>Write a Review</Text>
                    </TouchableOpacity>
                  )}

                  {booking.status === 'cancelled' && (
                    <TouchableOpacity
                      style={styles.rebookButton}
                      onPress={() => router.push(`/booking/${booking.venueId}`)}
                    >
                      <Text style={styles.rebookButtonText}>Book Again</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    padding: 20,
    paddingTop: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 15,
    color: '#64748B',
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    paddingHorizontal: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center',
    position: 'relative',
  },
  activeTab: {},
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#64748B',
  },
  activeTabText: {
    color: '#2DD4BF',
    fontWeight: '600',
  },
  tabIndicator: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: '#2DD4BF',
  },
  content: {
    flex: 1,
  },
  bookingsContainer: {
    padding: 20,
  },
  bookingCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
  },
  bookingImage: {
    width: '100%',
    height: 160,
    resizeMode: 'cover',
  },
  bookingInfo: {
    padding: 16,
  },
  bookingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  venueName: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    color: '#1E293B',
    marginRight: 8,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  detailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#64748B',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: 12,
    marginBottom: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  price: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2DD4BF',
  },
  priceLabel: {
    marginLeft: 6,
    fontSize: 13,
    color: '#64748B',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
  },
  cancelButton: {
    backgroundColor: '#FEF2F2',
    borderColor: '#FECACA',
  },
  cancelButtonText: {
    marginLeft: 6,
    fontSize: 14,
    fontWeight: '600',
    color: '#EF4444',
  },
  rescheduleButton: {
    backgroundColor: '#F0FDFA',
    borderColor: '#99F6E4',
  },
  rescheduleButtonText: {
    marginLeft: 6,
    fontSize: 14,
    fontWeight: '600',
    color: '#0F766E',
  },
  reviewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    backgroundColor: '#FFFBEB',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#FDE68A',
  },
  reviewButtonText: {
    marginLeft: 6,
    fontSize: 14,
    fontWeight: '600',
    color: '#D97706',
  },
  rebookButton: {
    paddingVertical: 12,
    backgroundColor: '#2DD4BF',
    borderRadius: 10,
    alignItems: 'center',
  },
  rebookButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1E293B',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 20,
  },
  browseButton: {
    marginTop: 24,
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: '#2DD4BF',
    borderRadius: 10,
  },
  browseButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
