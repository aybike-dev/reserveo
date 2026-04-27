import { Stack } from 'expo-router';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Modal,
  Animated,
} from 'react-native';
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
    guests: 4,
  },
  {
    id: '2',
    title: 'Toplantı Odası',
    date: '18 Ara 2024',
    time: '14:00',
    status: 'pending',
    location: 'Ofis A - Kat 3',
    guests: 8,
  },
  {
    id: '3',
    title: 'Kuaför Randevusu',
    date: '20 Ara 2024',
    time: '10:00',
    status: 'confirmed',
    location: 'Beauty Salon',
    guests: 1,
  },
  {
    id: '4',
    title: 'Doktor Randevusu',
    date: '22 Ara 2024',
    time: '11:15',
    status: 'confirmed',
    location: 'Merkez Hastane',
    guests: 1,
  },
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
      default: isDark ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-700',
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
    <SafeAreaView className="flex-1 bg-gray-50 dark:bg-gray-900">
      <Stack.Screen
        options={{
          headerShown: false,
        }}
      />

      {/* Modern Navbar */}
      <View className="border-b border-gray-100 bg-white/95 backdrop-blur-lg dark:border-gray-800 dark:bg-gray-900/95">
        <View className="px-6 py-4">
          <View className="flex-row items-center justify-between">
            <View className="flex-1">
              <Text className="text-3xl font-bold text-gray-900 dark:text-white">Reserveo</Text>
              <Text className="mt-1 text-sm text-gray-500 dark:text-gray-400"></Text>
            </View>
            <View className="flex-row items-center">
              <TouchableOpacity
                onPress={toggleMenu}
                className="rounded-full bg-gray-100/50 p-3 backdrop-blur-sm dark:bg-gray-800/50"
                activeOpacity={0.7}>
                <Ionicons name="menu" size={20} color={isDark ? '#ffffff' : '#000000'} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>

      {/* Stats Overview */}
      <View className="px-6 py-4">
        <View className="rounded-2xl border border-gray-100 bg-gradient-to-r from-blue-50 to-purple-50 p-6 dark:border-gray-800 dark:from-blue-600/20 dark:to-purple-600/20">
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-3xl font-bold text-gray-900 dark:text-white">
                {mockReservations.length}
              </Text>
              <Text className="font-medium text-gray-600 dark:text-gray-300">
                Aktif Rezervasyon
              </Text>
            </View>
            <View className="h-12 w-12 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-500/20">
              <Ionicons name="calendar" size={24} color={isDark ? '#60a5fa' : '#3b82f6'} />
            </View>
          </View>
        </View>
      </View>

      {/* Reservations List */}
      <ScrollView className="flex-1 px-6" showsVerticalScrollIndicator={false}>
        <View className="pb-20">
          {/*           
          İÇERİK 
           */}
        </View>
      </ScrollView>

      {/* Hamburger Menu Modal */}

      <Modal
        visible={isMenuOpen}
        transparent={true}
        animationType="none"
        onRequestClose={() => setIsMenuOpen(false)}>
        <View className="flex-1">
          {/* Overlay */}
          <Animated.View
            style={{
              opacity: overlayAnim,
            }}
            className="absolute inset-0 bg-black/50">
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
            className="absolute bottom-0 right-0 top-0 w-80 bg-white dark:bg-gray-900">
            <View className="flex-1 bg-white shadow-2xl dark:bg-gray-900">
              <SafeAreaView className="flex-1">
                {/* Menu Header */}
                <View className="border-b border-gray-100 px-6 py-6 dark:border-gray-800">
                  <View className="flex-row items-center justify-between">
                    <View>
                      <Text className="text-2xl font-bold text-gray-900 dark:text-white">
                        Reserveo
                      </Text>
                      <Text className="mt-1 text-sm text-gray-500 dark:text-gray-400"></Text>
                    </View>
                    <TouchableOpacity
                      onPress={() => setIsMenuOpen(false)}
                      className="rounded-full bg-gray-100 p-2 dark:bg-gray-800"
                      activeOpacity={0.7}>
                      <Ionicons name="close" size={20} color={isDark ? '#ffffff' : '#000000'} />
                    </TouchableOpacity>
                  </View>
                </View>

                {/* Menu Items */}
                <ScrollView className="flex-1 px-2 py-4">
                  {menuItems.map((item) => (
                    <TouchableOpacity
                      key={item.id}
                      className={`mx-2 mb-2 flex-row items-center rounded-xl px-4 py-4 ${
                        item.active ? 'bg-blue-50 dark:bg-blue-600/20' : 'transparent'
                      }`}
                      activeOpacity={0.7}
                      onPress={() => {
                        if (item.id === 4) {
                          setIsMenuOpen(false);
                          router.push('/theme');
                        } else if (item.id === 2) {
                          router.push('/reservations');
                          setIsMenuOpen(false);
                        } else {
                          setIsMenuOpen(false);
                        }
                      }}>
                      <View
                        className={`h-10 w-10 rounded-lg ${
                          item.active ? 'bg-blue-600' : 'bg-gray-100 dark:bg-gray-800'
                        } mr-4 items-center justify-center`}>
                        <Ionicons
                          name={item.icon as any}
                          size={20}
                          color={item.active ? '#ffffff' : isDark ? '#9ca3af' : '#6b7280'}
                        />
                      </View>
                      <Text
                        className={`text-base font-medium ${
                          item.active
                            ? 'text-blue-600 dark:text-blue-400'
                            : 'text-gray-700 dark:text-gray-300'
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
          onPress={() => router.push('/addReservation')}
          className="h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 shadow-xl"
          activeOpacity={0.8}>
          <Ionicons name="add" size={28} color="white" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
