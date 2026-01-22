import React, { useState, useEffect } from 'react';
import { View, Text, Animated, Easing } from 'react-native';
import { Activity, Flag, Layers, Heart, Calendar, Hourglass, Zap } from 'lucide-react-native';
import { calculateTimeStats, getGeneration, getCentury } from '../utils/milestoneEngine';
import { ShareButton } from './CommonUI';
import { WidgetLayoutItem } from '../types';
import { twMerge } from 'tailwind-merge';

interface CurrentAgeProps {
  dob: string;
  tob: string;
  onShare: (title: string, text: string) => void;
  layout?: WidgetLayoutItem;
}

export const CurrentAgeCard: React.FC<CurrentAgeProps> = ({ dob, tob, onShare, layout }) => {
  const [now, setNow] = useState(new Date());
  const [stats, setStats] = useState({ years: 0, months: 0, weeks: 0, days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [generation, setGeneration] = useState('');
  const [century, setCentury] = useState('');

  const scaleAnim = React.useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!dob) return;
    const [h, m] = tob.split(':').map(Number);
    const birthDate = new Date(dob);
    birthDate.setHours(h || 0, m || 0, 0, 0);
    setStats(calculateTimeStats(birthDate, now));
    setGeneration(getGeneration(birthDate.getFullYear()));
    setCentury(getCentury(birthDate.getFullYear()));
  }, [now, dob, tob]);

  useEffect(() => {
      const bpm = stats.years < 1 ? 140 : stats.years < 5 ? 110 : stats.years < 15 ? 90 : 72;
      const duration = (60 / bpm) * 1000;

      Animated.loop(
          Animated.sequence([
              Animated.timing(scaleAnim, { toValue: 1.15, duration: duration * 0.14, useNativeDriver: true, easing: Easing.ease }),
              Animated.timing(scaleAnim, { toValue: 1, duration: duration * 0.14, useNativeDriver: true, easing: Easing.ease }),
              Animated.timing(scaleAnim, { toValue: 1.15, duration: duration * 0.14, useNativeDriver: true, easing: Easing.ease }),
              Animated.timing(scaleAnim, { toValue: 1, duration: duration * 0.58, useNativeDriver: true, easing: Easing.ease }),
          ])
      ).start();
  }, [stats.years]);

  const isVisible = (key: string) => layout?.settings ? layout.settings[key] !== false : true;

  const StatTile = ({ label, value, icon: Icon, color }: { label: string, value: number, icon: any, color: string }) => {
    if (!isVisible(label)) return null;
    return (
        <View className="flex-1 min-w-[45%] bg-skin-card/40 border border-white/20 rounded-3xl p-4 items-center justify-center m-1 h-[100px]">
             <View className="absolute right-0 bottom-0 opacity-10 transform rotate-12">
                 <Icon size={40} color={color} />
             </View>
             <Text className="text-xl font-black text-skin-text mt-1">{value.toLocaleString()}</Text>
             <Text className="text-[9px] font-bold text-skin-muted uppercase tracking-widest">{label}</Text>
        </View>
    );
  };

  return (
    <View className="bg-skin-card/20 rounded-[2.5rem] border border-white/20 p-6 shadow-sm overflow-hidden">
        <View className="flex-row justify-between items-start mb-4">
             <View>
                 <View className="flex-row items-center gap-1 mb-2">
                     <Activity size={14} color="#f43f5e" />
                     <Text className="text-xs font-black text-skin-muted uppercase tracking-[0.2em]">Matrix</Text>
                 </View>
                 <View className="flex-row flex-wrap gap-2">
                     {isVisible('Generation') && <View className="flex-row items-center gap-1 bg-skin-card/60 px-2.5 py-1 rounded-full border border-white/10"><Flag size={10} color="#6366f1" /><Text className="text-[9px] font-black text-skin-text opacity-80 uppercase">{generation}</Text></View>}
                     {isVisible('Century') && <View className="flex-row items-center gap-1 bg-skin-card/60 px-2.5 py-1 rounded-full border border-white/10"><Layers size={10} color="#f59e0b" /><Text className="text-[9px] font-black text-skin-text opacity-80 uppercase">{century}</Text></View>}
                 </View>
             </View>
             <ShareButton title="My Life Matrix" text={`I am ${stats.years} years old.`} onClick={() => onShare("My Life Matrix", `I am ${stats.years} years, ${stats.months} months, and ${stats.days} days old.`)} />
        </View>

        <View className="justify-between">
             {isVisible('Seconds') && (
                 <View className="w-full bg-white/10 rounded-[2rem] p-6 border border-white/30 mb-3 items-center justify-center min-h-[180px]">
                     <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                         <Heart size={64} color="#f43f5e" fill="#f43f5e" fillOpacity={0.1} />
                     </Animated.View>
                     <Text className="text-3xl font-black text-skin-text mt-4 text-center">{stats.seconds.toLocaleString()}</Text>
                     <Text className="text-[9px] font-bold text-skin-muted uppercase tracking-[0.3em] opacity-60">Seconds Alive</Text>
                 </View>
             )}

             {isVisible('Years') && (
                 <View className="w-full bg-amber-500/5 p-5 rounded-[1.5rem] border border-white/20 flex-row items-center justify-between mb-3">
                      <View>
                          <Text className="text-3xl font-black text-skin-text">{stats.years}</Text>
                          <Text className="text-[9px] font-bold text-skin-muted uppercase tracking-wider opacity-80">Years</Text>
                      </View>
                      <Calendar size={24} color="#f59e0b" />
                 </View>
             )}

             <View className="flex-row flex-wrap w-full -m-1">
                <StatTile label="Months" value={stats.months} icon={Calendar} color="#10b981" />
                <StatTile label="Weeks" value={stats.weeks} icon={Layers} color="#14b8a6" />
                <StatTile label="Days" value={stats.days} icon={Zap} color="#3b82f6" />
                <StatTile label="Hours" value={stats.hours} icon={Hourglass} color="#8b5cf6" />
             </View>
        </View>
    </View>
  );
};
