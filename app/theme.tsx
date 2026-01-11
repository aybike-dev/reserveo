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
        case 'light': return 'border-amber-500';
        case 'dark': return 'border-blue-500';
        case 'system': return 'border-purple-500';
        default: return 'border-gray-200 dark:border-gray-700';
      }
    }
    return 'border-gray-200 dark:border-gray-700';
  };

  const getCheckmarkColor = (optionId: string) => {
    switch (optionId) {
      case 'light': return 'bg-amber-500';
      case 'dark': return 'bg-blue-500';
      case 'system': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  const handleThemeSelect = (selectedTheme: Theme) => {
    setTheme(selectedTheme);
  };

  return (
    <SafeAreaView className={`flex-1 ${isDark ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* Fixed Header */}
      <View className={`${isDark ? 'dark bg-gray-900/95 border-gray-800' : 'bg-white/95 border-gray-100'} backdrop-blur-lg border-b z-10`}>
        <View className="px-4 py-3 sm:px-6 sm:py-4">
          <View className="flex-row items-center">
            <TouchableOpacity
              onPress={() => router.back()}
              className={`p-2.5 sm:p-3 rounded-full ${isDark ? 'bg-gray-800/50' : 'bg-gray-100/50'} mr-3 sm:mr-4`}
              activeOpacity={0.7}
            >
              <Ionicons name="arrow-back" size={20} color={isDark ? '#ffffff' : '#000000'} />
            </TouchableOpacity>
            <View className="flex-1">
              <Text className={`text-xl sm:text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Tema Ayarları
              </Text>
              <Text className={`text-xs sm:text-sm text-gray-400 dark:text-gray-500'} mt-0.5 sm:mt-1`}>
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
        <View className="px-4 sm:px-6 pt-4 sm:pt-6 pb-2 sm:pb-4">
          <View className={`${isDark ? 'bg-gray-700 border-gray-600' : 'bg-slate-100 border-slate-200'} rounded-xl sm:rounded-2xl p-4 sm:p-6 border`}>
            <View className="flex-row items-center">
              <View className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full items-center justify-center mr-3 sm:mr-4 ${isDark ? 'bg-blue-600' : 'bg-blue-600'}`}>
                <Ionicons
                  name={isDark ? 'moon' : 'sunny'}
                  size={20}
                  color={isDark ? '#60a5fa' : '#fbbf24'}
                />
              </View>
              <View className="flex-1">
                <Text className={`text-base sm:text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'} mb-0.5 sm:mb-1`}>
                  Şu anki tema
                </Text>
                <Text className={`text-sm sm:text-base ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                  {theme === 'light' ? 'Light Mode' : theme === 'dark' ? 'Dark Mode' : 'Auto Mode'}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Theme Options */}
        <View className="px-4 sm:px-6 py-2 sm:py-4">
          <Text className={`text-base sm:text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'} mb-4`}>
            Tema Seçenekleri
          </Text>

          {/* Theme buttons with proper spacing */}
          {themeOptions.map((option, index) => (
            <View key={option.id} className={index < themeOptions.length - 1 ? 'mb-4' : ''}>
              <TouchableOpacity
                onPress={() => handleThemeSelect(option.id as Theme)}
                className={`dark:bg-gray-800 bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 border-2 ${getBorderColor(option.id)} ${
                  theme === option.id ? 'shadow-lg' : 'shadow-sm'
                }`}
                activeOpacity={0.8}
              >
                <View className="flex-row items-center">
                  <View className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl ${isDark ? 'bg-gray-700' : 'bg-gray-50'} items-center justify-center mr-3 sm:mr-4`}>
                    <Ionicons name={option.icon as any} size={20} color={option.iconColor} />
                  </View>

                  <View className="flex-1">
                    <Text className={`text-base sm:text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'} mb-0.5 sm:mb-1`}>
                      {option.title}
                    </Text>
                    <Text className={`text-xs sm:text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                      {option.description}
                    </Text>
                  </View>

                  {theme === option.id && (
                    <View className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full ${getCheckmarkColor(option.id)} items-center justify-center`}>
                      <Ionicons name="checkmark" size={14} color="white" />
                    </View>
                  )}
                </View>

                {/* Preview bars */}
                <View className="mt-3 sm:mt-4 flex-row gap-1.5">
                  <View className={`flex-1 h-1.5 sm:h-2 rounded-full ${
                    option.id === 'dark' ? 'bg-gray-700' :
                    option.id === 'light' ? 'bg-gray-200' : 'bg-blue-300'
                  }`} />
                  <View className={`flex-1 h-1.5 sm:h-2 rounded-full ${
                    option.id === 'dark' ? 'bg-gray-600' :
                    option.id === 'light' ? 'bg-gray-300' : 'bg-purple-400'
                  }`} />
                  <View className={`flex-1 h-1.5 sm:h-2 rounded-full ${
                    option.id === 'dark' ? 'bg-gray-500' :
                    option.id === 'light' ? 'bg-gray-400' : 'bg-indigo-500'
                  }`} />
                </View>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Info Section */}
        <View className="px-4 sm:px-6 pt-2 sm:pt-4 pb-4 sm:pb-6">
          <View className="bg-gray-50 dark:bg-gray-800 rounded-xl sm:rounded-2xl p-3 sm:p-4">
            <View className="flex-row items-start">
              <View className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-blue-100 dark:bg-blue-500/20 items-center justify-center mr-2.5 sm:mr-3 mt-0.5">
                <Ionicons
                  name="information-circle"
                  size={14}
                  color={isDark ? '#60a5fa' : '#3b82f6'}
                />
              </View>
              <View className="flex-1">
                <Text className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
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
