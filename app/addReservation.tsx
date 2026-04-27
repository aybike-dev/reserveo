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
  Modal,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';
import { useState } from 'react';
// Android için LayoutAnimation aktif et
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

type Theme = 'light' | 'dark' | 'system';

export default function AddReservationPage() {
  const { isDark } = useTheme();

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
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [formVisible, setFormVisible] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [titleValue, setTitleValue] = useState('');
  const [contentValue, setContentValue] = useState('');

  const handleAccordion = (idx: number) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setOpenIndex(openIndex === idx ? null : idx);
  };

  const handleSlotSelect = (date: string, slot: string) => {
    setSelectedDate(date);
    setSelectedSlot(slot);
    setConfirmVisible(true);
  };

  const handleConfirmYes = () => {
    setConfirmVisible(false);
    setFormVisible(true);
  };

  const handleConfirmNo = () => {
    setConfirmVisible(false);
  };

  const handleCloseForm = () => {
    setFormVisible(false);
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50 dark:bg-gray-900">
      <Stack.Screen options={{ headerShown: false }} />

      {/* Fixed Header */}
      <View className="z-10 border-b border-gray-100 bg-white/95 backdrop-blur-lg dark:border-gray-800 dark:bg-gray-900/95">
        <View className="px-4 py-3 sm:px-6 sm:py-4">
          <View className="flex-row items-center">
            <TouchableOpacity
              onPress={() => router.back()}
              className="mr-3 rounded-full bg-gray-100/50 p-2.5 dark:bg-gray-800/50 sm:mr-4 sm:p-3"
              activeOpacity={0.7}>
              <Ionicons name="arrow-back" size={20} color={isDark ? '#ffffff' : '#000000'} />
            </TouchableOpacity>
            <View className="flex-1">
              <Text className="text-xl font-bold text-gray-900 dark:text-white sm:text-2xl">
                Reservasyonlar
              </Text>
              <Text className="mt-0.5 text-xs text-gray-400 dark:text-gray-500 sm:mt-1 sm:text-sm">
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
              className="mb-3 rounded-2xl border border-gray-200 bg-white/80 dark:border-gray-700 dark:bg-gray-800/60">
              <TouchableOpacity
                className="flex-row items-center justify-between px-4 py-4"
                activeOpacity={0.8}
                onPress={() => handleAccordion(idx)}>
                <Text className="text-base font-semibold text-gray-900 dark:text-white">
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
                  <TimeSlots isDark={isDark} date={date} onSelect={handleSlotSelect} />
                </View>
              )}
            </View>
          ))}
        </View>
      </ScrollView>

      <Modal transparent visible={confirmVisible} animationType="fade">
        <View className="flex-1 items-center justify-center bg-black/40 px-6">
          <View className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800 ">
            <Text className="text-base font-semibold text-gray-900 dark:text-white">
              Rezervasyon yapmak istediginize emin misiniz?
            </Text>
            <View className="mt-4 flex-row justify-end gap-2">
              <TouchableOpacity
                onPress={handleConfirmNo}
                className="rounded-lg bg-gray-100 px-3 py-2 dark:bg-gray-700">
                <Text className="text-gray-700 dark:text-gray-200">Hayir</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleConfirmYes}
                className="rounded-lg bg-blue-600 px-3 py-2">
                <Text className="text-white">Evet</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal transparent visible={formVisible} animationType="fade">
        <View className="flex-1 items-center justify-center bg-black/40 px-6">
          <View className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
            <Text className="text-base font-semibold text-gray-900 dark:text-white">
              {(selectedDate ?? '') + ' - ' + (selectedSlot ?? '')}
            </Text>
            <View className="mt-3 gap-2">
              <TextInput
                value={titleValue}
                onChangeText={setTitleValue}
                placeholder="Baslik"
                placeholderTextColor="#9CA3AF"
                className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
              />
              <TextInput
                value={contentValue}
                onChangeText={setContentValue}
                placeholder="Icerik"
                placeholderTextColor="#9CA3AF"
                multiline
                className="min-h-[100px] rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                textAlignVertical="top"
              />
            </View>
            <View className="mt-4 flex-row justify-end">
              <TouchableOpacity
                onPress={handleCloseForm}
                className="rounded-lg bg-gray-100 px-3 py-2 dark:bg-gray-700">
                <Text className="text-gray-700 dark:text-gray-200">Kapat</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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

function TimeSlots({
  isDark,
  date,
  onSelect,
}: {
  isDark: boolean;
  date: string;
  onSelect: (date: string, slot: string) => void;
}) {
  const slots = generateTimeSlots();
  return (
    <View className="flex-row flex-wrap justify-between">
      {slots.map((slot) => (
        <TouchableOpacity
          key={slot}
          onPress={() => onSelect(date, slot)}
          activeOpacity={0.8}
          className="mb-2 w-[32%] items-center rounded-full border border-gray-200 bg-white px-2 py-2 text-gray-700 shadow-sm dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200">
          <Text className="text-xs font-semibold tracking-wide text-gray-700 dark:text-gray-200">
            {slot}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
