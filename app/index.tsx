import { Stack } from 'expo-router';
import { View, Text, ScrollView, TouchableOpacity, SafeAreaView, Modal, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';
import { useState, useRef, useEffect } from 'react';
import { router } from 'expo-router';

interface Reservation {
  id: string;
  title: string;
  date: string;
  time: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  location: string;
  guests?: number;
}

const mockReservations: Reservation[] = [
  {
    id: '1',
    title: 'Restoran Rezervasyonu',
    date: '15 Ara 2024',
    time: '19:30',
    status: 'confirmed',
    location: 'İstanbul Café',
    guests: 4
  },
  {
    id: '2',
    title: 'Toplantı Odası',
    date: '18 Ara 2024',
    time: '14:00',
    status: 'pending',
    location: 'Ofis A - Kat 3',
    guests: 8
  },
  {
    id: '3',
    title: 'Kuaför Randevusu',
    date: '20 Ara 2024',
    time: '10:00',
    status: 'confirmed',
    location: 'Beauty Salon',
    guests: 1
  },
  {
    id: '4',
    title: 'Doktor Randevusu',
    date: '22 Ara 2024',
    time: '11:15',
    status: 'confirmed',
    location: 'Merkez Hastane',
    guests: 1
  }
];

export default function Home() {
  const { isDark, setTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const slideAnim = useRef(new Animated.Value(300)).current;
  const overlayAnim = useRef(new Animated.Value(0)).current;

  const menuItems = [
    { id: 1, title: 'Ana Sayfa', icon: 'home-outline', active: true },
    { id: 2, title: 'Rezervasyonlarım', icon: 'calendar-outline', active: false },
    { id: 3, title: 'Favoriler', icon: 'heart-outline', active: false },
    { id: 4, title: 'Tema', icon: isDark ? 'sunny' : 'moon', active: false, isThemeToggle: true },
    { id: 5, title: 'Ayarlar', icon: 'settings-outline', active: false },
    { id: 6, title: 'Yardım', icon: 'help-circle-outline', active: false },
  ];

  useEffect(() => {
    if (isMenuOpen) {
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(overlayAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: 300,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(overlayAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [isMenuOpen]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const getStatusColor = (status: string) => {
    const baseColors = {
      confirmed: isDark ? 'bg-emerald-500/20 text-emerald-400' : 'bg-emerald-50 text-emerald-600',
      pending: isDark ? 'bg-amber-500/20 text-amber-400' : 'bg-amber-50 text-amber-600',
      cancelled: isDark ? 'bg-red-500/20 text-red-400' : 'bg-red-50 text-red-600',
      default: isDark ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-700'
    };

    switch (status) {
      case 'confirmed':
        return baseColors.confirmed;
      case 'pending':
        return baseColors.pending;
      case 'cancelled':
        return baseColors.cancelled;
      default:
        return baseColors.default;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'Onaylandı';
      case 'pending':
        return 'Beklemede';
      case 'cancelled':
        return 'İptal';
      default:
        return 'Bilinmiyor';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'checkmark-circle';
      case 'pending':
        return 'time';
      case 'cancelled':
        return 'close-circle';
      default:
        return 'help-circle';
    }
  };

  return (
    <SafeAreaView className={`flex-1 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <Stack.Screen options={{
        headerShown: false
      }} />

      {/* Modern Navbar */}
      <View className={`${isDark ? 'bg-gray-900/95' : 'bg-white/95'} backdrop-blur-lg border-b ${isDark ? 'border-gray-800' : 'border-gray-100'}`}>
        <View className="px-6 py-4">
          <View className="flex-row justify-between items-center">
            <View className="flex-1">
              <Text className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Reserveo
              </Text>
              <Text className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'} mt-1`}>
              </Text>
            </View>
            <View className="flex-row items-center">
              <TouchableOpacity
                onPress={toggleMenu}
                className={`p-3 rounded-full ${isDark ? 'bg-gray-800/50' : 'bg-gray-100/50'} backdrop-blur-sm`}
                activeOpacity={0.7}
              >
                <Ionicons
                  name="menu"
                  size={20}
                  color={isDark ? '#ffffff' : '#000000'}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>

      {/* Stats Overview */}
      <View className="px-6 py-4">
        <View className={`${isDark ? 'bg-gradient-to-r from-blue-600/20 to-purple-600/20' : 'bg-gradient-to-r from-blue-50 to-purple-50'} rounded-2xl p-6 border ${isDark ? 'border-gray-800' : 'border-gray-100'}`}>
          <View className="flex-row justify-between items-center">
            <View>
              <Text className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                {mockReservations.length}
              </Text>
              <Text className={`${isDark ? 'text-gray-300' : 'text-gray-600'} font-medium`}>
                Aktif Rezervasyon
              </Text>
            </View>
            <View className={`w-12 h-12 rounded-full ${isDark ? 'bg-blue-500/20' : 'bg-blue-100'} items-center justify-center`}>
              <Ionicons
                name="calendar"
                size={24}
                color={isDark ? '#60a5fa' : '#3b82f6'}
              />
            </View>
          </View>
        </View>
      </View>

      {/* Reservations List */}
      <ScrollView className="flex-1 px-6" showsVerticalScrollIndicator={false}>
        <View className="pb-20">
          {mockReservations.map((reservation) => (
            <TouchableOpacity
              key={reservation.id}
              className={`${isDark ? 'bg-gray-800/50' : 'bg-white'} rounded-2xl p-5 mb-4 backdrop-blur-sm border ${isDark ? 'border-gray-700/50' : 'border-gray-100'}`}
              activeOpacity={0.8}
            >
              <View className="flex-row justify-between items-start mb-4">
                <View className="flex-1 mr-3">
                  <Text className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'} mb-1`}>
                    {reservation.title}
                  </Text>
                  <View className="flex-row items-center">
                    <Ionicons name="location" size={14} color={isDark ? '#9ca3af' : '#6b7280'} />
                    <Text className={`${isDark ? 'text-gray-400' : 'text-gray-500'} ml-1 text-sm`}>
                      {reservation.location}
                    </Text>
                  </View>
                </View>
                <View className={`px-3 py-1.5 rounded-xl flex-row items-center ${getStatusColor(reservation.status)}`}>
                  <Ionicons
                    name={getStatusIcon(reservation.status)}
                    size={12}
                    color={isDark ? (reservation.status === 'confirmed' ? '#34d399' : reservation.status === 'pending' ? '#fbbf24' : '#f87171') : (reservation.status === 'confirmed' ? '#059669' : reservation.status === 'pending' ? '#d97706' : '#dc2626')}
                  />
                  <Text className="text-xs font-medium ml-1">
                    {getStatusText(reservation.status)}
                  </Text>
                </View>
              </View>

              <View className="flex-row justify-between items-center">
                <View className="flex-row items-center space-x-4">
                  <View className="flex-row items-center">
                    <View className={`w-8 h-8 rounded-lg ${isDark ? 'bg-blue-500/20' : 'bg-blue-100'} items-center justify-center mr-3`}>
                      <Ionicons name="calendar-outline" size={16} color={isDark ? '#60a5fa' : '#3b82f6'} />
                    </View>
                    <View>
                      <Text className={`${isDark ? 'text-gray-300' : 'text-gray-600'} text-sm font-medium`}>
                        {reservation.date}
                      </Text>
                      <Text className={`${isDark ? 'text-gray-400' : 'text-gray-500'} text-xs`}>
                        {reservation.time}
                      </Text>
                    </View>
                  </View>
                </View>

                {reservation.guests && (
                  <View className="flex-row items-center">
                    <Ionicons name="people-outline" size={16} color={isDark ? '#9ca3af' : '#6b7280'} />
                    <Text className={`${isDark ? 'text-gray-400' : 'text-gray-500'} ml-1 text-sm`}>
                      {reservation.guests} kişi
                    </Text>
                  </View>
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Hamburger Menu Modal */}
      <Modal
        visible={isMenuOpen}
        transparent={true}
        animationType="none"
        onRequestClose={() => setIsMenuOpen(false)}
      >
        <View className="flex-1">
          {/* Overlay */}
          <Animated.View
            style={{
              opacity: overlayAnim,
            }}
            className="absolute inset-0 bg-black/50"
          >
            <TouchableOpacity
              className="flex-1"
              onPress={() => setIsMenuOpen(false)}
              activeOpacity={1}
            />
          </Animated.View>

          {/* Menu - Right Side */}
          <Animated.View
            style={{
              transform: [{ translateX: slideAnim }],
            }}
            className={`absolute right-0 top-0 bottom-0 w-80 ${isDark ? 'bg-gray-900' : 'bg-white'}`}
          >
            <View className={`flex-1 ${isDark ? 'bg-gray-900' : 'bg-white'} shadow-2xl`}>
            <SafeAreaView className="flex-1">
              {/* Menu Header */}
              <View className={`px-6 py-6 border-b ${isDark ? 'border-gray-800' : 'border-gray-100'}`}>
                <View className="flex-row items-center justify-between">
                  <View>
                    <Text className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      Reserveo
                    </Text>
                    <Text className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'} mt-1`}>
                    </Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => setIsMenuOpen(false)}
                    className={`p-2 rounded-full ${isDark ? 'bg-gray-800' : 'bg-gray-100'}`}
                    activeOpacity={0.7}
                  >
                    <Ionicons
                      name="close"
                      size={20}
                      color={isDark ? '#ffffff' : '#000000'}
                    />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Menu Items */}
              <ScrollView className="flex-1 px-2 py-4">
                {menuItems.map((item) => (
                  <TouchableOpacity
                    key={item.id}
                    className={`flex-row items-center px-4 py-4 mx-2 rounded-xl mb-2 ${
                      item.active
                        ? isDark ? 'bg-blue-600/20' : 'bg-blue-50'
                        : 'transparent'
                    }`}
                    activeOpacity={0.7}
                    onPress={() => {
                      if (item.isThemeToggle) {
                        setIsMenuOpen(false);
                        router.push('/theme');
                      } else {
                        // Handle other navigation here
                        setIsMenuOpen(false);
                      }
                    }}
                  >
                    <View className={`w-10 h-10 rounded-lg ${
                      item.active
                        ? 'bg-blue-600'
                        : isDark ? 'bg-gray-800' : 'bg-gray-100'
                    } items-center justify-center mr-4`}>
                      <Ionicons
                        name={item.icon as any}
                        size={20}
                        color={
                          item.active
                            ? '#ffffff'
                            : isDark ? '#9ca3af' : '#6b7280'
                        }
                      />
                    </View>
                    <Text className={`text-base font-medium ${
                      item.active
                        ? isDark ? 'text-blue-400' : 'text-blue-600'
                        : isDark ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      {item.title}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </SafeAreaView>
            </View>
          </Animated.View>
        </View>
      </Modal>

      {/* Floating Add Button */}
      <View className="absolute bottom-8 right-6">
        <TouchableOpacity
          className="bg-blue-600 w-16 h-16 rounded-2xl items-center justify-center shadow-xl"
          activeOpacity={0.8}
        >
          <Ionicons name="add" size={28} color="white" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
