import React, { useState, useEffect } from 'react';
import { View, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { format } from 'date-fns';
import { Clock, Calendar } from 'lucide-react-native';
import { Milestone } from '../types';
import { getCountdownString } from '../utils/milestoneEngine';
import { cssInterop } from 'nativewind';

cssInterop(LinearGradient, { className: 'style' });

interface NextBigOneProps {
  milestone: Milestone;
}

export const NextBigOne: React.FC<NextBigOneProps> = ({ milestone }) => {
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getCountdownString(milestone.date));
    }, 1000);
    return () => clearInterval(timer);
  }, [milestone]);

  return (
    <LinearGradient
      colors={['#4f46e5', '#7e22ce']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      className="w-full rounded-[1.5rem] p-6 shadow-xl h-full relative overflow-hidden justify-between"
    >
      <View className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white opacity-10 rounded-full" />
      <View className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-white opacity-10 rounded-full" />

      <View>
          <View className="flex-row items-center gap-2 mb-1">
            <Clock size={12} color="#c7d2fe" />
            <Text className="text-indigo-200 text-[10px] font-bold uppercase tracking-wider">The Next Big One</Text>
          </View>
          <Text className="text-3xl font-black mb-2 text-white leading-tight tracking-tighter">
            {milestone.title}
          </Text>
          <Text className="text-sm text-indigo-100 opacity-90" numberOfLines={2}>
            {milestone.sourceEventName !== "Birth" ? `${milestone.sourceEventName}: ` : ''}
            {milestone.description}
          </Text>
      </View>

      <View className="bg-white/10 rounded-2xl p-4 mt-4 border border-white/20">
          <Text className="text-2xl font-mono font-black mb-1 text-white text-center">{timeLeft}</Text>
          <View className="flex-row items-center gap-2 justify-center">
            <Calendar size={12} color="#c7d2fe" />
            <Text className="text-[10px] font-bold text-indigo-200">
                {format(milestone.date, 'dd/MM/yyyy')}
            </Text>
          </View>
      </View>
    </LinearGradient>
  );
};
