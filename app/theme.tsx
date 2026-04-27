import { Stack, router } from 'expo-router';
import { View, Text, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';

type Theme = 'light' | 'dark' | 'system';

export default function ThemePage() {
  const { theme, setTheme, isDark } = useTheme();

  console.log('Current isDark:', isDark, 'theme:', theme);

  const themeOptions = [
    {
      id: 'light',
      title: 'Light Mode',
      description: 'Açık tema ile uygulamayı kullan',
      icon: 'sunny',
      iconColor: '#fbbf24',
    },
    {
      id: 'dark',
      title: 'Dark Mode',
      description: 'Koyu tema ile uygulamayı kullan',
      icon: 'moon',
      iconColor: '#4f46e5',
    },
    {
      id: 'system',
      title: 'Auto Mode',
      description: 'Sistem ayarlarını takip et',
      icon: 'phone-portrait',
      iconColor: '#8b5cf6',
    },
  ];

  const getBorderColor = (optionId: string) => {
    if (theme === optionId) {
      switch (optionId) {
        case 'light':
          return 'border-amber-500';
        case 'dark':
          return 'border-blue-500';
        case 'system':
          return 'border-purple-500';
        default:
          return 'border-gray-200 dark:border-gray-700';
      }
    }
    return 'border-gray-200 dark:border-gray-700';
  };

  const getCheckmarkColor = (optionId: string) => {
    switch (optionId) {
      case 'light':
        return 'bg-amber-500';
      case 'dark':
        return 'bg-blue-500';
      case 'system':
        return 'bg-purple-500';
      default:
        return 'bg-gray-500';
    }
  };

  const handleThemeSelect = (selectedTheme: Theme) => {
    setTheme(selectedTheme);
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
                Tema Ayarları
              </Text>
              <Text className="mt-0.5 text-xs text-gray-400 dark:text-gray-500 sm:mt-1 sm:text-sm">
                Görünüm tercihini seç
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Scrollable Content */}
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 32,
          flexGrow: 1,
        }}>
        {/* Current Theme Info */}
        <View className="px-4 pb-2 pt-4 sm:px-6 sm:pb-4 sm:pt-6">
          <View className="rounded-xl border border-slate-200 bg-slate-100 p-4 dark:border-gray-600 dark:bg-gray-700 sm:rounded-2xl sm:p-6">
            <View className="flex-row items-center">
              <View className="mr-3 h-10 w-10 items-center justify-center rounded-full bg-blue-600 sm:mr-4 sm:h-12 sm:w-12">
                <Ionicons
                  name={isDark ? 'moon' : 'sunny'}
                  size={20}
                  color={isDark ? '#60a5fa' : '#fbbf24'}
                />
              </View>
              <View className="flex-1">
                <Text className="mb-0.5 text-base font-semibold text-gray-900 dark:text-white sm:mb-1 sm:text-lg">
                  Şu anki tema
                </Text>
                <Text className="text-sm text-gray-600 dark:text-gray-300 sm:text-base">
                  {theme === 'light' ? 'Light Mode' : theme === 'dark' ? 'Dark Mode' : 'Auto Mode'}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Theme Options */}
        <View className="px-4 py-2 sm:px-6 sm:py-4">
          <Text className="mb-4 text-base font-semibold text-gray-900 dark:text-white sm:text-lg">
            Tema Seçenekleri
          </Text>

          {/* Theme buttons with proper spacing */}
          {themeOptions.map((option, index) => (
            <View key={option.id} className={index < themeOptions.length - 1 ? 'mb-4' : ''}>
              <TouchableOpacity
                onPress={() => handleThemeSelect(option.id as Theme)}
                className={`rounded-xl border-2 bg-white p-4 dark:bg-gray-800 sm:rounded-2xl sm:p-6 ${getBorderColor(option.id)} ${
                  theme === option.id ? 'shadow-lg' : 'shadow-sm'
                }`}
                activeOpacity={0.8}>
                <View className="flex-row items-center">
                  <View className="mr-3 h-12 w-12 items-center justify-center rounded-xl bg-gray-50 dark:bg-gray-700 sm:mr-4 sm:h-14 sm:w-14 sm:rounded-2xl">
                    <Ionicons name={option.icon as any} size={20} color={option.iconColor} />
                  </View>

                  <View className="flex-1">
                    <Text className="mb-0.5 text-base font-semibold text-gray-900 dark:text-white sm:mb-1 sm:text-lg">
                      {option.title}
                    </Text>
                    <Text className="text-xs text-gray-500 dark:text-gray-400 sm:text-sm">
                      {option.description}
                    </Text>
                  </View>

                  {theme === option.id && (
                    <View
                      className={`${getCheckmarkColor(option.id)} h-5 w-5 items-center justify-center rounded-full sm:h-6 sm:w-6`}>
                      <Ionicons name="checkmark" size={14} color="white" />
                    </View>
                  )}
                </View>

                {/* Preview bars */}
                <View className="mt-3 flex-row gap-1.5 sm:mt-4">
                  <View
                    className={`h-1.5 flex-1 rounded-full sm:h-2 ${
                      option.id === 'dark'
                        ? 'bg-gray-700'
                        : option.id === 'light'
                          ? 'bg-gray-200'
                          : 'bg-blue-300'
                    }`}
                  />
                  <View
                    className={`h-1.5 flex-1 rounded-full sm:h-2 ${
                      option.id === 'dark'
                        ? 'bg-gray-600'
                        : option.id === 'light'
                          ? 'bg-gray-300'
                          : 'bg-purple-400'
                    }`}
                  />
                  <View
                    className={`h-1.5 flex-1 rounded-full sm:h-2 ${
                      option.id === 'dark'
                        ? 'bg-gray-500'
                        : option.id === 'light'
                          ? 'bg-gray-400'
                          : 'bg-indigo-500'
                    }`}
                  />
                </View>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Info Section */}
        <View className="px-4 pb-4 pt-2 sm:px-6 sm:pb-6 sm:pt-4">
          <View className="rounded-xl bg-gray-50 p-3 dark:bg-gray-800 sm:rounded-2xl sm:p-4">
            <View className="flex-row items-start">
              <View className="mr-2.5 mt-0.5 h-7 w-7 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-500/20 sm:mr-3 sm:h-8 sm:w-8">
                <Ionicons
                  name="information-circle"
                  size={14}
                  color={isDark ? '#60a5fa' : '#3b82f6'}
                />
              </View>
              <View className="flex-1">
                <Text className="mb-1 text-xs font-medium text-gray-700 dark:text-gray-300 sm:text-sm">
                  Auto Mode Hakkında
                </Text>
                <Text className="text-xs leading-relaxed text-gray-500 dark:text-gray-400">
                  Auto mode seçildiğinde uygulama, cihazınızın sistem ayarlarını takip eder.
                  Cihazınız dark mode&apos;a geçtiğinde uygulama da otomatik olarak dark tema
                  kullanır.
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
