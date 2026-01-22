import React from 'react';
import { View, Text, Pressable, Platform } from 'react-native';
import { LayoutDashboard, History, User } from 'lucide-react-native';
import { BlurView } from 'expo-blur';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

const cn = (...inputs: (string | undefined | null | false)[]) => twMerge(clsx(inputs));

export type AppView = 'dashboard' | 'timeline' | 'profile' | 'settings' | 'about' | 'utilities' | 'vedic' | 'event' | 'widget-editor';

interface NavBarProps {
    currentView: AppView;
    setView: (view: AppView) => void;
}

export const NavBar: React.FC<NavBarProps> = ({ currentView, setView }) => {
    const NavItem = ({ view, icon: Icon, label }: { view: AppView, icon: any, label: string }) => {
        // Simple check for active state
        const isActive = currentView === view;
        return (
            <Pressable onPress={() => setView(view)} className="items-center justify-center flex-1 py-2">
                <View className={cn("p-2 rounded-2xl", isActive ? "bg-skin-primary/10" : "bg-transparent")}>
                    <Icon size={24} color={isActive ? "#4f46e5" : "#94a3b8"} />
                </View>
                {isActive && <Text className="text-[10px] font-bold text-skin-primary mt-1">{label}</Text>}
            </Pressable>
        );
    };

    const Container = Platform.OS === 'ios' ? BlurView : View;
    const containerProps = Platform.OS === 'ios' ? { intensity: 80, tint: 'light' } : { style: { backgroundColor: 'rgba(255,255,255,0.9)' }};

    return (
        <View className="absolute bottom-8 left-6 right-6 rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/20 elevation-5">
            {/* @ts-ignore */}
            <Container {...containerProps} className="flex-row items-center justify-between px-2 bg-skin-card/80">
                <NavItem view="dashboard" icon={LayoutDashboard} label="Matrix" />
                <NavItem view="timeline" icon={History} label="Timeline" />
                <NavItem view="profile" icon={User} label="Profile" />
            </Container>
        </View>
    );
};
