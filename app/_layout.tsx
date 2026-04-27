import '../global.css';
import { Stack } from 'expo-router';
import { ThemeProvider, useTheme } from '../contexts/ThemeContext';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';

function AppLayout() {
  const { isDark } = useTheme();

  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack />
    </>
  );
}

export default function Layout() {
  return (
    <ThemeProvider>
      <WithDarkRoot>
        <AppLayout />
      </WithDarkRoot>
    </ThemeProvider>
  );
}

function WithDarkRoot({ children }: { children: React.ReactNode }) {
  const { isDark } = useTheme();
  return <View className={isDark ? 'dark flex-1' : 'flex-1'}>{children}</View>;
}
