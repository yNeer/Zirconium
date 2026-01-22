import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserProfile, CustomEvent, CustomReminder, ThemeMode, WidgetLayoutItem } from '../types';

const STORAGE_KEY = 'life_milestones_data';

const DEFAULT_DOB = new Date(new Date().setFullYear(new Date().getFullYear() - 25)).toISOString().split('T')[0];
const DEFAULT_PROFILE: UserProfile = {
  name: 'User',
  dob: DEFAULT_DOB,
  tob: '12:00',
  theme: 'basic',
  themeMode: 'system',
  isOnboarded: false,
  soundEnabled: true,
  hinduSystem: 'amanta',
  milestoneNotes: {},
  navPreference: 'notifications',
  isDeveloper: false,
  customAppThemes: [],
  customShareThemes: [],
  autoSyncEnabled: false,
  pendingSyncQueue: [],
  lastFullSync: undefined,
  dashboardLayout: undefined
};

export const useAppData = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [customEvents, setCustomEvents] = useState<CustomEvent[]>([]);
  const [reminders, setReminders] = useState<CustomReminder[]>([]);

  // Load data
  useEffect(() => {
      const loadData = async () => {
          try {
              const saved = await AsyncStorage.getItem(STORAGE_KEY);
              if (saved) {
                  const parsed = JSON.parse(saved);
                  let theme = parsed.profile?.theme || 'basic';
                  let mode = parsed.profile?.themeMode || 'system';
                  // Fix legacy theme/mode if needed
                  if (theme === 'light' || theme === 'dark') {
                       mode = theme as ThemeMode;
                       theme = 'basic';
                  }

                  const loadedProfile = { ...DEFAULT_PROFILE, ...(parsed.profile || {}), theme, themeMode: mode };
                  setProfile(loadedProfile);

                  if (Array.isArray(parsed.customEvents)) {
                      setCustomEvents(parsed.customEvents.map((e: any) => ({...e, date: new Date(e.date)})));
                  }
                  if (parsed.reminders) setReminders(parsed.reminders);
              }
          } catch (e) {
              console.error("Failed to load data", e);
          } finally {
              setIsLoaded(true);
          }
      };
      loadData();
  }, []);

  // Save data
  useEffect(() => {
      if (!isLoaded) return;
      const saveData = async () => {
          try {
              await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ profile, customEvents, reminders }));
          } catch (e) {
              console.error("Failed to save data", e);
          }
      };
      saveData();
  }, [profile, customEvents, reminders, isLoaded]);

  const updateProfile = useCallback((updates: Partial<UserProfile>) => {
      setProfile(prev => ({ ...prev, ...updates }));
  }, []);

  const resetData = useCallback(async () => {
    try {
        await AsyncStorage.removeItem(STORAGE_KEY);
        setProfile(DEFAULT_PROFILE);
        setCustomEvents([]);
        setReminders([]);
    } catch(e) { console.error("Reset failed", e); }
  }, []);

  const importData = useCallback(async (jsonString: string) => {
      try {
        const json = JSON.parse(jsonString);
        if (json.profile || json.customEvents || json.reminders) {
            const newProfile = json.profile ? { ...DEFAULT_PROFILE, ...json.profile } : DEFAULT_PROFILE;
            const newEvents = json.customEvents ? json.customEvents.map((e: any) => ({...e, date: new Date(e.date)})) : [];
            const newReminders = json.reminders || [];

            setProfile(newProfile);
            setCustomEvents(newEvents);
            setReminders(newReminders);

            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({
                profile: newProfile,
                customEvents: newEvents,
                reminders: newReminders
            }));
        }
      } catch (err) {
        console.error("Import failed", err);
      }
  }, []);

  const addCustomEvent = useCallback((evt: CustomEvent) => {
      setCustomEvents(prev => [...prev, evt]);
  }, []);

  const removeCustomEvent = useCallback((id: string) => {
      setCustomEvents(prev => prev.filter(e => e.id !== id));
  }, []);

  const saveMilestoneNote = useCallback((id: string, text: string) => {
      setProfile(prev => ({
          ...prev,
          milestoneNotes: { ...prev.milestoneNotes, [id]: text }
      }));
  }, []);

  const addReminder = useCallback((r: CustomReminder) => setReminders(prev => [...prev, r]), []);
  const removeReminder = useCallback((id: string) => setReminders(prev => prev.filter(r => r.id !== id)), []);
  const updateReminder = useCallback((r: CustomReminder) => setReminders(prev => prev.map(ex => ex.id === r.id ? r : ex)), []);

  const updateDashboardLayout = useCallback((layout: WidgetLayoutItem[]) => {
      updateProfile({ dashboardLayout: layout });
  }, [updateProfile]);

  return {
    isLoaded,
    profile,
    updateProfile,
    customEvents,
    addCustomEvent,
    removeCustomEvent,
    reminders,
    addReminder,
    removeReminder,
    updateReminder,
    importData,
    resetData,
    saveMilestoneNote,
    updateDashboardLayout,
    user: null, // Stub
    login: async () => {}, // Stub
    logout: async () => {}, // Stub
    syncAllEvents: async () => 0 // Stub
  };
};
