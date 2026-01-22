import './global.css';
import React, { useState, useMemo } from 'react';
import { StatusBar } from 'expo-status-bar';
import { View, Text } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppData } from './hooks/useAppData';
import { getAllMilestones } from './utils/milestoneEngine';
import { Native } from './utils/nativeWrapper';
import { ThemeProvider } from './context/ThemeContext';
import { NavBar, AppView } from './components/NavBar';
import DashboardGrid from './components/DashboardGrid';
import { NextBigOne } from './components/NextBigOne';
import { NextBirthdayCard } from './components/NextBirthdayCard';
import { CurrentAgeCard } from './components/CurrentAgeCard';
import { WidgetLayoutItem } from './types';
import { Loading } from './components/CommonUI';

function AppContent() {
  const { profile, customEvents, isLoaded } = useAppData();
  const [currentView, setCurrentView] = useState<AppView>('dashboard');
  const insets = useSafeAreaInsets();

  const milestones = useMemo(() => {
      if (!profile.dob) return [];
      return getAllMilestones(new Date(profile.dob), profile.tob, customEvents);
  }, [profile.dob, profile.tob, customEvents]);

  const upcomingMilestone = useMemo(() => milestones.find(m => !m.isPast), [milestones]);

  const defaultLayout: WidgetLayoutItem[] = [
      { id: 'age_card', colSpan: 4, rowSpan: 2 },
      { id: 'next_big', colSpan: 4, rowSpan: 1 },
      { id: 'birthday_card', colSpan: 2, rowSpan: 1 },
  ];

  const currentLayout = profile.dashboardLayout || defaultLayout;

  const widgetMap = useMemo(() => ({
      'next_big': upcomingMilestone ? <NextBigOne milestone={upcomingMilestone} /> : null,
      'age_card': <CurrentAgeCard dob={profile.dob} tob={profile.tob} onShare={(t, txt) => Native.share.shareText(t, txt)} layout={currentLayout.find(l => l.id === 'age_card')} />,
      'birthday_card': <NextBirthdayCard dob={profile.dob} onShare={(t, txt) => Native.share.shareText(t, txt)} />,
  }), [upcomingMilestone, profile, currentLayout]);

  if (!isLoaded) return <Loading />;

  return (
    // @ts-ignore className
    <ThemeProvider themeId={profile.theme} mode={profile.themeMode} className="flex-1 bg-skin-base">
      <StatusBar style={profile.themeMode === 'dark' ? 'light' : 'dark'} />
      <View style={{ flex: 1, paddingTop: insets.top }}>
        <View className="flex-1 pb-20">
             {currentView === 'dashboard' && (
                 <View className="flex-1 px-4 pt-4">
                     <View className="mb-6 flex-row justify-between items-end">
                        <View>
                            <Text className="text-3xl font-black text-skin-text">Hello, <Text className="text-skin-primary">{profile.name.split(' ')[0]}</Text></Text>
                            <Text className="text-sm font-bold text-skin-muted opacity-70">Personalize your life matrix.</Text>
                        </View>
                     </View>
                     <DashboardGrid widgets={widgetMap} layout={currentLayout} />
                 </View>
             )}
             {currentView === 'timeline' && (
                 <View className="flex-1 items-center justify-center"><Text className="text-skin-text font-bold text-xl">Timeline (Coming Soon)</Text></View>
             )}
             {currentView === 'profile' && (
                 <View className="flex-1 items-center justify-center"><Text className="text-skin-text font-bold text-xl">Profile (Coming Soon)</Text></View>
             )}
        </View>
        <NavBar currentView={currentView} setView={setCurrentView} />
      </View>
    </ThemeProvider>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AppContent />
    </SafeAreaProvider>
  );
}
