import React from 'react';
import { View, Text, Pressable, ActivityIndicator, Alert } from 'react-native';
import { Loader2, Share2, LucideIcon } from 'lucide-react-native';
import Svg, { Circle, Polyline } from 'react-native-svg';
import { Native } from '../utils/nativeWrapper';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

// Helper for classes
const cn = (...inputs: (string | undefined | null | false)[]) => twMerge(clsx(inputs));

// --- Logo Component ---
export const Logo: React.FC<{ className?: string, width?: number, height?: number }> = ({ className = "w-8 h-8", width=32, height=32 }) => {
  return (
    <View className={cn("rounded-full shadow-xl bg-skin-primary items-center justify-center overflow-hidden", className)} style={{width, height}}>
       <View className="w-[90%] h-[90%] rounded-full bg-white/10 border border-white/20 items-center justify-center relative">
            <Svg viewBox="0 0 24 24" width="70%" height="70%" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <Circle cx="12" cy="12" r="10" strokeOpacity="0.9" />
                <Polyline points="12 6 12 12 16 14" />
            </Svg>
            <View className="absolute w-[18%] h-[18%] bg-yellow-400 rounded-full shadow-sm z-20 border border-black/10" style={{top:'50%', left:'50%', transform:[{translateX:-2.8}, {translateY:-2.8}]}} />
       </View>
    </View>
  );
};

// --- Loading Component ---
export const Loading: React.FC = () => {
  return (
    <View className="flex-1 items-center justify-center min-h-[50vh] w-full">
      <ActivityIndicator size="large" className="mb-2 text-skin-primary" color="#4f46e5" />
      <Text className="text-xs font-bold uppercase tracking-wider text-skin-muted">Loading...</Text>
    </View>
  );
};

// --- ShareButton Component ---
interface ShareButtonProps {
  title: string;
  text: string;
  className?: string;
  iconSize?: number;
  onClick?: () => void;
}

export const ShareButton: React.FC<ShareButtonProps> = ({ title, text, className = "", iconSize = 18, onClick }) => {
  const handleShare = async () => {
    if (onClick) { onClick(); return; }
    await Native.share.shareText(title, text);
  };

  return (
    <Pressable
        onPress={handleShare}
        className={cn(`p-2 rounded-full active:bg-black/10 dark:active:bg-white/10`, className)}
        accessibilityLabel="Share"
    >
      <Share2 size={iconSize} color="#fff" style={{ opacity: 0.9 }} />
    </Pressable>
  );
};

// --- SegmentedControl Component ---
interface SegmentedOption {
    value: string;
    label: string | React.ReactNode;
    icon?: LucideIcon;
}

interface SegmentedControlProps {
    options: SegmentedOption[];
    selected: string;
    onChange: (value: any) => void;
    containerClass?: string;
    activeClass?: string;
    inactiveClass?: string;
}

export const SegmentedControl: React.FC<SegmentedControlProps> = ({
    options, selected, onChange,
    containerClass = "bg-skin-base border border-white/10",
    activeClass = "bg-skin-card shadow-sm",
    inactiveClass = ""
}) => {
    return (
        <View className={cn(`p-1 rounded-[1.5rem] flex-row relative overflow-hidden`, containerClass)}>
            {options.map((opt) => {
                const isActive = selected === opt.value;
                const Icon = opt.icon;
                return (
                    <Pressable
                        key={opt.value}
                        onPress={() => onChange(opt.value)}
                        className={cn(`flex-1 min-h-[44px] py-2 px-4 rounded-xl flex-row items-center justify-center gap-2`, isActive ? activeClass : inactiveClass)}
                    >
                        {Icon && <Icon size={16} className={isActive ? "text-skin-text" : "text-skin-muted"} color={isActive ? "black" : "gray"} />}
                        <Text className={cn(`text-[11px] font-black uppercase tracking-widest`, isActive ? "text-skin-text" : "text-skin-muted")} numberOfLines={1}>
                            {opt.label}
                        </Text>
                    </Pressable>
                );
            })}
        </View>
    );
};
