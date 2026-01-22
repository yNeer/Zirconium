
export enum MilestoneCategory {
  Power = 'Power',
  Standard = 'Standard',
  Repdigit = 'Repdigit',
  Sequence = 'Sequence',
  Math = 'Math',
  Hourly = 'Hourly',
  Weeks = 'Weeks',
  Months = 'Months',
  Minutes = 'Minutes',
  Seconds = 'Seconds',
  Birthday = 'Birthday',
  Anniversary = 'Anniversary',
  Custom = 'Custom'
}

export enum CustomEventCategory {
  Personal = 'Personal',
  Career = 'Career',
  Relationship = 'Relationship',
  Other = 'Other'
}

export interface Milestone {
  id: string;
  value: number;
  unit: 'days' | 'hours' | 'weeks' | 'months' | 'minutes' | 'seconds' | 'years';
  date: Date;
  category: MilestoneCategory;
  title: string;
  description: string;
  isPast: boolean;
  color: string;
  sourceEventName?: string;
  customType?: string;
}

export interface CustomEvent {
  id: string;
  name: string;
  date: Date;
  category: CustomEventCategory;
  type?: string;
}

export type ReminderCategory = 'Life' | 'Health' | 'Finance' | 'Social' | 'Other';
export type ReminderPriority = 'Low' | 'Medium' | 'High';

export interface CustomReminder {
  id: string;
  title: string;
  body: string;
  date: string;
  time: string;
  isActive: boolean;
  category?: ReminderCategory;
  priority?: ReminderPriority;
  repeat?: 'None' | 'Daily' | 'Weekly' | 'Monthly' | 'Yearly';
  repeatDays?: number[];
}

export type ThemeId = 'basic' | 'material_you' | 'google' | 'ai_future' | 'vedic' | 'golden' | 'cyberpunk' | 'ios' | 'sunset' | string;
export type ThemeMode = 'light' | 'dark' | 'system';

export interface ColorPalette {
    base: string;
    card: string;
    text: string;
    muted: string;
    primary: string;
    border: string;
    input: string;
}

export interface Theme {
  id: ThemeId;
  name: string;
  isCustom?: boolean;
  properties?: {
    radius: string;
    fontHeader: string;
    fontBody: string;
    cardOpacity: string;
    borderWidth: string;
  };
  schemes: {
      light: ColorPalette;
      dark: ColorPalette;
  };
}

export interface CustomShareTheme {
    id: string;
    name: string;
    background: string;
    textColor: string;
    fontFamily?: string;
}

export interface Child {
    id: string;
    name: string;
    dob: string;
}

export interface LoveCustomEvent {
    id: string;
    title: string;
    date: string;
}

export interface LoveData {
    enabled: boolean;
    partnerName?: string;
    firstDate?: string;
    engagement?: string;
    wedding?: string;
    children: Child[];
    customEvents?: LoveCustomEvent[];
}

export interface UserProfile {
  name: string;
  dob: string;
  tob: string;
  theme: ThemeId;
  themeMode: ThemeMode;
  avatar?: string;
  isOnboarded?: boolean;
  love?: LoveData;
  soundEnabled?: boolean;
  hinduSystem?: 'amanta' | 'purnimanta';
  milestoneNotes?: Record<string, string>;
  navPreference?: 'notifications' | 'vedic';
  isDeveloper?: boolean;
  customAppThemes?: Theme[];
  customShareThemes?: CustomShareTheme[];
  autoSyncEnabled?: boolean;
  pendingSyncQueue?: { eventId: string; dueAt: number }[];
  lastFullSync?: string;
  dashboardLayout?: WidgetLayoutItem[];
}

export interface WidgetLayoutItem {
    id: string;
    colSpan: 1 | 2 | 3 | 4;
    rowSpan: 1 | 2;
    isHidden?: boolean;
    background?: string;
    settings?: Record<string, boolean>;
    customTitle?: string;
}
