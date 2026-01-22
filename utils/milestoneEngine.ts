
import { addDays, addHours, addWeeks, addMonths, addMinutes, addSeconds, addYears, isPast, differenceInYears, differenceInMonths, differenceInWeeks, differenceInDays, differenceInHours, differenceInMinutes, differenceInSeconds } from 'date-fns';
import { Milestone, MilestoneCategory, CustomEvent } from '../types';

// High-Contrast Accessible Palette
export const CATEGORY_COLORS: Record<MilestoneCategory, string> = {
  [MilestoneCategory.Birthday]: '#ef4444',    // Red-500 (Primary Life Events)
  [MilestoneCategory.Anniversary]: '#db2777', // Pink-600
  [MilestoneCategory.Power]: '#2563eb',       // Blue-600
  [MilestoneCategory.Standard]: '#0891b2',    // Cyan-600
  [MilestoneCategory.Weeks]: '#0d9488',       // Teal-600
  [MilestoneCategory.Months]: '#059669',      // Emerald-600
  [MilestoneCategory.Hourly]: '#d97706',      // Amber-600
  [MilestoneCategory.Math]: '#b45309',        // Orange-700 (Distinct from Red)
  [MilestoneCategory.Repdigit]: '#7c3aed',    // Violet-600
  [MilestoneCategory.Sequence]: '#c026d3',    // Fuchsia-600
  [MilestoneCategory.Minutes]: '#4f46e5',     // Indigo-600
  [MilestoneCategory.Seconds]: '#9333ea',     // Purple-600
  [MilestoneCategory.Custom]: '#ca8a04',      // Yellow-600 (Gold)
};

// --- Time Calculations ---

export const calculateTimeStats = (start: Date, end: Date) => {
    return {
        years: differenceInYears(end, start),
        months: differenceInMonths(end, start),
        weeks: differenceInWeeks(end, start),
        days: differenceInDays(end, start),
        hours: differenceInHours(end, start),
        minutes: differenceInMinutes(end, start),
        seconds: differenceInSeconds(end, start),
    };
};

export const calculateCosmicStats = (targetDate: Date, dobString: string, tobString: string) => {
    const dob = new Date(dobString);
    const [h, m] = tobString.split(':').map(Number);
    dob.setHours(h || 0, m || 0);

    const diffMs = Math.abs(targetDate.getTime() - dob.getTime());
    const totalDays = diffMs / (1000 * 60 * 60 * 24);

    return {
        earthRotations: Math.floor(totalDays),
        sunOrbits: (totalDays / 365.2422).toFixed(2),
    };
};

export const getCountdownString = (target: Date, now: Date = new Date()): string => {
    const diffSec = differenceInSeconds(target, now);
    if (diffSec <= 0) return 'Today!';

    const days = Math.floor(diffSec / (3600 * 24));
    const hours = Math.floor((diffSec % (3600 * 24)) / 3600);
    const minutes = Math.floor((diffSec % 3600) / 60);
    const seconds = diffSec % 60;

    return `${days}d ${hours}h ${minutes}m ${seconds}s`;
};

// --- Helpers ---

export const getGeneration = (year: number): string => {
  if (year >= 2025) return "Generation Beta";
  if (year >= 2013) return "Generation Alpha";
  if (year >= 1997) return "Generation Z";
  if (year >= 1981) return "Millennial (Gen Y)";
  if (year >= 1965) return "Generation X";
  if (year >= 1946) return "Baby Boomer";
  if (year >= 1928) return "Silent Generation";
  if (year >= 1901) return "Greatest Generation";
  return "Lost Generation";
};

export const getCentury = (year: number): string => {
  const century = Math.ceil(year / 100);
  const suffix = ["th", "st", "nd", "rd"][century % 10 > 3 ? 0 : Number(century % 100 - century % 10 !== 10) * (century % 10)] || "th";
  return `${century}${suffix} Century`;
};

export const getGoogleCalendarUrl = (milestone: Milestone): string => {
  const start = milestone.date.toISOString().replace(/-|:|\.\d\d\d/g, "");
  const end = addHours(milestone.date, 1).toISOString().replace(/-|:|\.\d\d\d/g, ""); // 1 hour duration

  const title = encodeURIComponent(milestone.title);
  const descText = `${milestone.description}\n\nby Life Milestone App`;
  const details = encodeURIComponent(descText);

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${start}/${end}&details=${details}&sprop=website:lifemilestones.app`;
};

// --- Number Generators ---

const generatePowerArray = (limit: number): number[] => {
  const nums: number[] = [];
  let current = 10;
  while (current <= limit) {
    nums.push(current);
    current *= 10;
  }
  return nums;
};

const generateStandardArray = (limit: number): number[] => {
  const nums = new Set<number>([1, 5, 10, 20, 25, 50, 75]);
  for (let m = 100; m <= limit; m += 100) {
      if(m > limit) break;
      if (m % 500 === 0 || m % 1000 === 0 || m === 25000) {
           nums.add(m);
      }
  }
  [500, 1000, 1500, 2000, 2500, 5000, 7500, 15000, 25000, 30000].forEach(n => {
      if (n <= limit) nums.add(n);
  });
  return Array.from(nums).sort((a, b) => a - b);
};

const generateRepdigits = (limit: number): number[] => {
  const nums: number[] = [];
  for (let d = 1; d <= 9; d++) {
    let current = d;
    while (current <= limit) {
      if (current > 10) {
          nums.push(current);
      }
      current = current * 10 + d;
    }
  }
  return nums.sort((a, b) => a - b);
};

const generateSequences = (limit: number): number[] => {
    const seqs = [123, 1234, 12345, 123456, 12321, 121, 101, 1001, 2002];
    return seqs.filter(n => n <= limit);
};

const generateMath = (limit: number): { value: number, desc: string, subCat: string }[] => {
    const results: { value: number, desc: string, subCat: string }[] = [];
    const piNums = [314, 3141, 31415];
    piNums.forEach(n => {
        if(n <= limit) results.push({ value: n, desc: `A circular moment in time (Digits of Pi). Perfectly irrational.`, subCat: 'Pi' });
    });
    let a = 0, b = 1;
    while (b <= limit) {
        if (b > 100) {
            results.push({ value: b, desc: 'Aligning with nature\'s Golden Ratio. A moment of perfect proportion.', subCat: 'Fibonacci' });
        }
        const temp = a + b;
        a = b;
        b = temp;
    }
    for (let i = 10; i * i <= limit; i++) {
        if (i % 25 === 0 || i === 100 || i === 50) {
            results.push({ value: i*i, desc: `A Perfect Square (${i}²). Your timeline is perfectly balanced today.`, subCat: 'Square' });
        }
    }
    return results;
};

const getOrdinalSuffix = (n: number) => {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return (s[(v - 20) % 10] || s[v] || s[0]);
};

// --- Main Calculator ---

export const calculateMilestones = (baseDate: Date, baseTimeStr: string = "00:00", sourceName: string = "Birth"): Milestone[] => {
  const milestones: Milestone[] = [];
  const isBirth = sourceName === "Birth";
  const isWedding = sourceName.toLowerCase() === "wedding";

  let prefix = isBirth ? '' : `${sourceName} is `;
  let suffix = isBirth ? '' : ' Old';
  if (isWedding) { prefix = ''; suffix = ' of Marriage'; }

  const [hours, minutes] = baseTimeStr.split(':').map(Number);
  const startDateTime = new Date(baseDate);
  if (isNaN(startDateTime.getTime())) return [];
  startDateTime.setHours(hours || 0, minutes || 0, 0, 0);

  const currentAge = differenceInYears(new Date(), startDateTime);
  let maxYears = 100;
  if (currentAge >= 105) maxYears = 120;
  else if (currentAge >= 90) maxYears = 110;

  const daysInLimit = Math.ceil(maxYears * 365.25);
  const hoursInLimit = daysInLimit * 24;

  const powerDays = generatePowerArray(daysInLimit);
  const standardDays = generateStandardArray(daysInLimit);
  const repDays = generateRepdigits(daysInLimit);
  const seqDays = generateSequences(daysInLimit);
  const mathData = generateMath(daysInLimit);

  const addDayMilestone = (val: number, cat: MilestoneCategory, desc: string, customTitle?: string) => {
    const mDate = addDays(startDateTime, val);
    let displayTitle = customTitle || `${val.toLocaleString()} Days`;
    if (!customTitle && !isBirth) displayTitle = `${prefix}${val.toLocaleString()} Days${suffix}`;

    milestones.push({
      id: `${sourceName}-${cat}-${val}-days`,
      value: val,
      unit: 'days',
      date: mDate,
      category: cat,
      title: displayTitle,
      description: desc,
      isPast: isPast(mDate),
      color: CATEGORY_COLORS[cat],
      sourceEventName: sourceName
    });
  };

  powerDays.forEach(d => {
      let desc = "A monumental Power of 10.";
      if (d === 100) desc = "First triple-digit day! The trial period is officially over.";
      if (d === 1000) desc = "The Kilo-day! Four digits (approx 2.7 years).";
      if (d === 10000) desc = "The 10k Club! 10,000 days – roughly 27 years of experience.";
      if (d === 100000) desc = "The Centennial of Days. A legendary feat achieved by very few.";
      addDayMilestone(d, MilestoneCategory.Power, desc);
  });

  standardDays.forEach(d => {
      let desc = "A nice round number to celebrate.";
      if (d === 5000) desc = "5,000 Days. Approx 13.6 years.";
      if (d === 10000) desc = "10,000 Days. Welcome to the 5-digit club.";
      if (d === 25000) desc = "25,000 Days. The Quarter Century of Days (approx 68 years).";
      addDayMilestone(d, MilestoneCategory.Standard, desc);
  });

  repDays.forEach(d => {
      let desc = "A lucky repdigit! All the numbers align.";
      if (d === 11111) desc = "The Picket Fence. 11,111 days. Make a big wish!";
      if (d === 22222) desc = "Deuces Wild. 22,222 days. Balance and duality.";
      addDayMilestone(d, MilestoneCategory.Repdigit, desc);
  });

  seqDays.forEach(d => {
      let desc = "A unique sequential pattern in time.";
      if (d === 12345) desc = "1-2-3-4-5. The Great Sequence.";
      if (d === 12321) desc = "A Palindrome Day. 12,321 reads the same forwards and backwards.";
      addDayMilestone(d, MilestoneCategory.Sequence, desc);
  });

  mathData.forEach(m => addDayMilestone(m.value, MilestoneCategory.Math, m.desc));

  const hourlyUnits = [10000, 50000, 100000, 200000, 250000, 500000, 750000, 1000000];
  hourlyUnits.forEach(h => {
      if (h <= hoursInLimit) {
          const mDate = addHours(startDateTime, h);
          let desc = "An hourly jubilee.";
          if (h === 10000) desc = "The Mastery Milestone. 10,000 hours to master a skill.";
          if (h === 100000) desc = "100,000 Hours. Welcome to double-digit age in hours (approx 11.4 years).";
          let displayTitle = `${h.toLocaleString()} Hours`;
          if (!isBirth) displayTitle = `${prefix}${h.toLocaleString()} Hours${suffix}`;
          milestones.push({ id: `${sourceName}-hourly-${h}`, value: h, unit: 'hours', date: mDate, category: MilestoneCategory.Hourly, title: displayTitle, description: desc, isPast: isPast(mDate), color: CATEGORY_COLORS[MilestoneCategory.Hourly], sourceEventName: sourceName });
      }
  });

  const weekUnits = [500, 1000, 1500, 2000, 2500, 3000, 4000, 5000, 6000];
  weekUnits.forEach(w => {
    if (w * 7 <= daysInLimit) {
        const mDate = addWeeks(startDateTime, w);
        let desc = `You have lived ${w} weeks.`;
        if (w === 1000) desc = "1,000 Weeks. Approx 19 years old.";
        let displayTitle = `${w.toLocaleString()} Weeks`;
        if (!isBirth) displayTitle = `${prefix}${w.toLocaleString()} Weeks${suffix}`;
        milestones.push({ id: `${sourceName}-weeks-${w}`, value: w, unit: 'weeks', date: mDate, category: MilestoneCategory.Weeks, title: displayTitle, description: desc, isPast: isPast(mDate), color: CATEGORY_COLORS[MilestoneCategory.Weeks], sourceEventName: sourceName });
    }
  });

  const monthUnits = [200, 300, 400, 500, 600, 700, 800, 900, 1000, 1200, 1300, 1400];
  monthUnits.forEach(m => {
    if (m * 30 <= daysInLimit) {
        const mDate = addMonths(startDateTime, m);
        let desc = "A massive monthly milestone.";
        if (m === 300) desc = "300 Months. Silver Jubilee (25 years) in months!";
        let displayTitle = `${m.toLocaleString()} Months`;
        if (!isBirth) displayTitle = `${prefix}${m.toLocaleString()} Months${suffix}`;
        milestones.push({ id: `${sourceName}-months-${m}`, value: m, unit: 'months', date: mDate, category: MilestoneCategory.Months, title: displayTitle, description: desc, isPast: isPast(mDate), color: CATEGORY_COLORS[MilestoneCategory.Months], sourceEventName: sourceName });
    }
  });

  const minuteUnits = [10000000, 50000000, 100000000, 500000000, 600000000];
  minuteUnits.forEach(m => {
    const minutesInLimit = hoursInLimit * 60;
    if (m <= minutesInLimit) {
        const mDate = addMinutes(startDateTime, m);
        let desc = "Count them if you dare.";
        if (m === 10000000) desc = "10 Million Minutes. Roughly 19 years.";
        let displayTitle = `${(m/1000000).toString()}M Minutes`;
        if (!isBirth) displayTitle = `${prefix}${(m/1000000).toString()}M Minutes${suffix}`;
        milestones.push({ id: `${sourceName}-minutes-${m}`, value: m, unit: 'minutes', date: mDate, category: MilestoneCategory.Minutes, title: displayTitle, description: desc, isPast: isPast(mDate), color: CATEGORY_COLORS[MilestoneCategory.Minutes], sourceEventName: sourceName });
    }
  });

  const secondUnits = [1000000000, 1500000000, 2000000000, 3000000000, 4000000000];
  secondUnits.forEach(s => {
      const secondsInLimit = hoursInLimit * 3600;
      if (s <= secondsInLimit) {
        const mDate = addSeconds(startDateTime, s);
        let desc = "Another billion seconds tick by.";
        if (s === 1000000000) desc = "The Gigasecond. 1 Billion seconds (approx 31.7 years).";
        let displayTitle = `${(s/1000000000).toString()} Billion Seconds`;
        if (!isBirth) displayTitle = `${prefix}${(s/1000000).toString()} Billion Seconds${suffix}`;
        milestones.push({ id: `${sourceName}-seconds-${s}`, value: s, unit: 'seconds', date: mDate, category: MilestoneCategory.Seconds, title: displayTitle, description: desc, isPast: isPast(mDate), color: CATEGORY_COLORS[MilestoneCategory.Seconds], sourceEventName: sourceName });
      }
  });

  const recurrenceCategory = isBirth ? MilestoneCategory.Birthday : MilestoneCategory.Anniversary;
  for (let i = 1; i <= maxYears; i++) {
    const mDate = addYears(startDateTime, i);
    let title = '';
    let desc = '';
    if (isBirth) { title = `${i}${getOrdinalSuffix(i)} Birthday`; desc = `Completing orbit number ${i} around the sun.`; }
    else if (isWedding) { title = `${i}${getOrdinalSuffix(i)} Wedding Anniversary`; desc = `Celebrating ${i} year${i > 1 ? 's' : ''} of marriage.`; }
    else { title = `${sourceName}'s ${i}${getOrdinalSuffix(i)} Anniversary`; desc = `Celebrating ${i} year${i > 1 ? 's' : ''} of ${sourceName}.`; }
    milestones.push({ id: `${sourceName}-recurrence-${i}`, value: i, unit: 'years', date: mDate, category: recurrenceCategory, title: title, description: desc, isPast: isPast(mDate), color: CATEGORY_COLORS[recurrenceCategory], sourceEventName: sourceName })
  }

  return milestones.sort((a, b) => a.date.getTime() - b.date.getTime());
};

export const getAllMilestones = (dob: Date | null, tob: string, customEvents: CustomEvent[]): Milestone[] => {
  if (!dob) return [];
  let allMilestones = calculateMilestones(dob, tob, "Birth");
  customEvents.forEach(evt => {
     if (isNaN(new Date(evt.date).getTime())) return;
     const evtMilestones = calculateMilestones(evt.date, "00:00", evt.name);
     const onlyAnniversaries = evt.id === 'love-meet' || evt.id === 'love-engage';
     const filteredAndColored = evtMilestones.filter(m => { if (onlyAnniversaries) return m.category === MilestoneCategory.Anniversary; return true; }).map(m => {
             const isAnniversary = m.category === MilestoneCategory.Anniversary;
             return { ...m, color: isAnniversary ? CATEGORY_COLORS[MilestoneCategory.Anniversary] : CATEGORY_COLORS[MilestoneCategory.Custom], category: isAnniversary ? MilestoneCategory.Anniversary : MilestoneCategory.Custom, description: isAnniversary ? m.description : `${m.description} (since ${evt.name})`, customType: evt.type || (evt.category === 'Relationship' ? 'Love' : evt.category) };
         });
     allMilestones = [...allMilestones, ...filteredAndColored];
  });
  return allMilestones.sort((a, b) => a.date.getTime() - b.date.getTime());
};
