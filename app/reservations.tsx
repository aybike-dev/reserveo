import { Stack, router } from 'expo-router';
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  LayoutAnimation,
  UIManager,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';
import { useState } from 'react';
// Android için LayoutAnimation aktif et
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

type Theme = 'light' | 'dark' | 'system';

export default function ReservationsPage() {
  const { theme, setTheme, isDark } = useTheme();

  // Bugünden itibaren 10 günün tarihini oluştur
  const today = new Date();
  const dateList: string[] = [];
  for (let i = 0; i < 10; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    // Türkçe format: 16 Ocak 2026
    const formatted = d.toLocaleDateString('tr-TR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
    dateList.push(formatted);
  }

  // Accordion state
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleAccordion = (idx: number) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <SafeAreaView className={`flex-1 ${isDark ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* Fixed Header */}
      <View
        className={`${isDark ? 'dark border-gray-800 bg-gray-900/95' : 'border-gray-100 bg-white/95'} z-10 border-b backdrop-blur-lg`}>
        <View className="px-4 py-3 sm:px-6 sm:py-4">
          <View className="flex-row items-center">
            <TouchableOpacity
              onPress={() => router.back()}
              className={`rounded-full p-2.5 sm:p-3 ${isDark ? 'bg-gray-800/50' : 'bg-gray-100/50'} mr-3 sm:mr-4`}
              activeOpacity={0.7}>
              <Ionicons name="arrow-back" size={20} color={isDark ? '#ffffff' : '#000000'} />
            </TouchableOpacity>
            <View className="flex-1">
              <Text
                className={`text-xl font-bold sm:text-2xl ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Reservasyonlar
              </Text>
              <Text
                className={`dark:text-gray-500'} mt-0.5 text-xs text-gray-400 sm:mt-1 sm:text-sm`}>
                Tüm rezervasyonlarını görüntüle
              </Text>
            </View>
          </View>
        </View>
      </View>

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 32,
          flexGrow: 1,
        }}>
        <View className="px-4 pt-4">
          {dateList.map((date, idx) => (
            <View
              key={date}
              className={`mb-3 rounded-2xl border ${isDark ? 'border-gray-700 bg-gray-800/60' : 'border-gray-200 bg-white/80'}`}>
              <TouchableOpacity
                className="flex-row items-center justify-between px-4 py-4"
                activeOpacity={0.8}
                onPress={() => handleAccordion(idx)}>
                <Text
                  className={`text-base font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {date}
                </Text>
                <Ionicons
                  name={openIndex === idx ? 'chevron-up' : 'chevron-down'}
                  size={22}
                  color={isDark ? '#fff' : '#222'}
                />
              </TouchableOpacity>
              {openIndex === idx && (
                <View className="px-4 pb-4">
                  <TimeSlots isDark={isDark} />
                </View>
              )}
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// 09:00-09:30, 09:30-10:00, ..., 17:30-18:00 arası saat aralıklarını oluşturan yardımcı fonksiyon ve bileşen
function generateTimeSlots(): string[] {
  const slots: string[] = [];
  let startHour = 9;
  let startMinute = 0;
  for (let i = 0; i < 18; i++) {
    const endMinute = startMinute === 0 ? 30 : 0;
    const endHour = startMinute === 0 ? startHour : startHour + 1;
    const pad = (n: number) => n.toString().padStart(2, '0');
    const slot = `${pad(startHour)}:${pad(startMinute)}-${pad(endHour)}:${pad(endMinute)}`;
    slots.push(slot);
    if (startMinute === 0) {
      startMinute = 30;
    } else {
      startMinute = 0;
      startHour++;
    }
  }
  return slots;
}

function TimeSlots({ isDark }: { isDark: boolean }) {
  const slots = generateTimeSlots();
  return (
    <View className="flex-row flex-wrap gap-2">
      {slots.map((slot) => (
        <View
          key={slot}
          className={`mb-2 rounded-lg px-2 py-1 ${isDark ? 'bg-gray-700 text-gray-200' : 'bg-gray-100 text-gray-700'}`}>
          <Text className={`text-xs font-medium ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>
            {slot}
          </Text>
        </View>
      ))}
    </View>
  );
}
