import { Platform, Share, Alert, Vibration } from 'react-native';
import * as Haptics from 'expo-haptics';
import * as Sharing from 'expo-sharing';
// import * as Notifications from 'expo-notifications'; // Not installed yet

export const isNative = Platform.OS !== 'web';

export const Native = {
  // --- UI & Feedback ---
  ui: {
      configureStatusBar: async (isDark: boolean) => {
          // Handled by Expo StatusBar component usually, but we can do imperative if needed
          // For now, no-op or we can import setStatusBar style
      },
      openBatterySettings: async () => {
          if (!isNative) {
              Alert.alert("Not available", "Battery optimization settings are only available in the native app.");
              return;
          }
          Alert.alert("Info", "Please ensure 'Battery Optimization' is set to 'Unrestricted' for reliable alarms.");
      }
  },

  // --- Haptics ---
  haptics: {
    impact: async (style: 'light' | 'medium' | 'heavy' = 'light') => {
      if (!isNative) return;
      let impactStyle;
      switch (style) {
          case 'medium': impactStyle = Haptics.ImpactFeedbackStyle.Medium; break;
          case 'heavy': impactStyle = Haptics.ImpactFeedbackStyle.Heavy; break;
          default: impactStyle = Haptics.ImpactFeedbackStyle.Light; break;
      }
      await Haptics.impactAsync(impactStyle);
    },
    notification: async (type: 'success' | 'warning' | 'error') => {
        if (!isNative) return;
        let notifType;
        switch (type) {
            case 'success': notifType = Haptics.NotificationFeedbackType.Success; break;
            case 'warning': notifType = Haptics.NotificationFeedbackType.Warning; break;
            case 'error': notifType = Haptics.NotificationFeedbackType.Error; break;
        }
        await Haptics.notificationAsync(notifType);
    },
    vibrate: async () => {
        Vibration.vibrate(200);
    }
  },

  // --- Notifications (Stubbed) ---
  notifications: {
      schedule: async (id: number, title: string, body: string, date: Date, extraData?: any) => {
          console.log('Notification scheduled:', title, date);
          // TODO: Implement expo-notifications
      },
      cancel: async (id: number) => {
          console.log('Notification cancelled:', id);
      },
      getPending: async () => {
          return [];
      }
  },

  // --- File System & Sharing ---
  share: {
      shareText: async (title: string, text: string) => {
          try {
              await Share.share({
                  message: `${title}\n${text}`,
                  title: title,
              });
          } catch (e) {
              console.log('Share cancelled or failed', e);
          }
      },
      shareFile: async (title: string, text: string, fileName: string, uri: string) => {
          if (isNative) {
              try {
                  if (await Sharing.isAvailableAsync()) {
                      await Sharing.shareAsync(uri, { dialogTitle: title });
                  } else {
                      Alert.alert("Sharing not available");
                  }
              } catch (e) {
                  console.error("Native share failed", e);
                  Alert.alert("Failed to share file.");
              }
          }
      },
      saveImage: async (fileName: string, uri: string) => {
           // TODO: Implement MediaLibrary
           Alert.alert("Not implemented", "Saving images requires MediaLibrary permissions.");
      }
  }
};
