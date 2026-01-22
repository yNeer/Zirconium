import React, { useState, useEffect } from 'react';
import { View, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Cake, Gift } from 'lucide-react-native';
import { format, differenceInDays, addYears, isPast, isSameDay } from 'date-fns';
import { ShareButton } from './CommonUI';

interface NextBirthdayProps {
  dob: string;
  onShare: (title: string, text: string) => void;
}

export const NextBirthdayCard: React.FC<NextBirthdayProps> = ({ dob, onShare }) => {
  const [nextBirthday, setNextBirthday] = useState<Date | null>(null);
  const [turningAge, setTurningAge] = useState<number>(0);
  const [daysLeft, setDaysLeft] = useState<number>(0);

  useEffect(() => {
    if (!dob) return;
    const birthDate = new Date(dob);
    const now = new Date();
    let nextBday = new Date(birthDate);
    nextBday.setFullYear(now.getFullYear());
    if (isPast(nextBday) && !isSameDay(nextBday, now)) { nextBday = addYears(nextBday, 1); }
    setNextBirthday(nextBday);
    setTurningAge(nextBday.getFullYear() - birthDate.getFullYear());
    setDaysLeft(differenceInDays(nextBday, now));
  }, [dob]);

  if (!nextBirthday) return null;

  return (
    <LinearGradient
        colors={['#f43f5e', '#db2777']}
        start={{x:0, y:0}} end={{x:1, y:1}}
        className="rounded-[2rem] p-6 shadow-xl relative overflow-hidden flex-1 min-h-[250px] justify-between"
    >
       <View className="absolute top-0 right-0 p-4 opacity-10">
            <Cake size={120} color="white" />
       </View>
       <View className="flex-row justify-between items-start mb-6 z-10">
            <View className="flex-row items-center gap-2 bg-black/10 px-3 py-1 rounded-full border border-white/10">
                <Gift size={12} color="white" />
                <Text className="text-[10px] font-bold text-white uppercase tracking-wider">Countdown</Text>
            </View>
            <ShareButton
                title="My Upcoming Birthday" text={`I'm turning ${turningAge} in just ${daysLeft} days!`}
                className="bg-white/10"
                onClick={() => onShare("My Upcoming Birthday", `I'm turning ${turningAge} in just ${daysLeft} days!`)}
            />
       </View>
       <View className="z-10">
            <Text className="text-2xl font-black tracking-tighter text-white">Turning {turningAge}</Text>
            <Text className="text-xs text-pink-100 font-bold mb-4 opacity-90 uppercase tracking-widest">{format(nextBirthday, 'dd/MM/yyyy')}</Text>
            <View className="bg-white/20 rounded-[1.5rem] p-4 border border-white/20 flex-row items-center justify-between">
                <View>
                    <Text className="text-[10px] uppercase font-bold text-white opacity-70">Days Left</Text>
                    <Text className="text-3xl font-mono font-black text-white">{daysLeft}</Text>
                </View>
                <Cake size={32} color="white" style={{opacity: 0.8}} />
            </View>
       </View>
    </LinearGradient>
  );
};
