"use client";

export type Sport = 'Cricket' | 'Kabaddi' | 'Athletics' | 'Wrestling' | 'Kho-Kho' | 'Yoga' | 'Weightlifting' | 'Javelin';

export interface Athlete {
  id: string;
  name: string;
  age: number;
  sport: Sport;
  school: string;
  createdAt: string;
}

export interface Trial {
  id: string;
  athleteId: string;
  type: 'Bowling Speed' | 'Batting Score' | 'Sprint 100m' | 'High Jump' | 'Long Jump' | 'Vertical Leap' | 'Sprint 20m';
  value: number; // km/h, runs, seconds, or cm
  unit: string;
  date: string;
}

export interface CoachNote {
  id: string;
  athleteId: string;
  note: string;
  date: string;
}

export interface TrainingPlan {
  id: string;
  athleteId: string;
  planText: string;
  createdAt: string;
}

export interface NewsItem {
  id: string;
  title: string;
  content: string;
  date: string;
  category: 'Trial' | 'Selection' | 'Scouting';
  location: string;
}

export interface Scholarship {
  id: string;
  title: string;
  organization: string;
  description: string;
  deadline: string;
  link: string;
}

export interface SuccessStory {
  id: string;
  name: string;
  origin: string;
  sport: string;
  achievement: string;
  story: string;
  imageSeed: string;
}

export interface AlumniStar {
  id: string;
  name: string;
  school: string;
  achievement: string;
  date: string;
}

const STORAGE_KEYS = {
  ATHLETES: 'kp_athletes',
  TRIALS: 'kp_trials',
  NOTES: 'kp_notes',
  ALUMNI: 'kp_alumni',
  PLANS: 'kp_training_plans',
};

// Seed Data - Exactly 10 per core sport as requested
const MOCK_ATHLETES: Athlete[] = [
  // Cricket (10)
  { id: 'c1', name: 'Arjun Singh', age: 15, sport: 'Cricket', school: 'Rampur High', createdAt: new Date().toISOString() },
  { id: 'c2', name: 'Rahul Patel', age: 14, sport: 'Cricket', school: 'Vikas Vidhyalaya', createdAt: new Date().toISOString() },
  { id: 'c3', name: 'Sachin Patil', age: 16, sport: 'Cricket', school: 'Zilla Parishad School', createdAt: new Date().toISOString() },
  { id: 'c4', name: 'Ishant Sharma', age: 15, sport: 'Cricket', school: 'Rampur High', createdAt: new Date().toISOString() },
  { id: 'c5', name: 'Rohit K.', age: 16, sport: 'Cricket', school: 'Model School', createdAt: new Date().toISOString() },
  { id: 'c6', name: 'Virat B.', age: 14, sport: 'Cricket', school: 'Vikas Vidhyalaya', createdAt: new Date().toISOString() },
  { id: 'c7', name: 'Shubman G.', age: 15, sport: 'Cricket', school: 'Zilla Parishad School', createdAt: new Date().toISOString() },
  { id: 'c8', name: 'Rishabh P.', age: 15, sport: 'Cricket', school: 'Model School', createdAt: new Date().toISOString() },
  { id: 'c9', name: 'Jasprit B.', age: 16, sport: 'Cricket', school: 'Rampur High', createdAt: new Date().toISOString() },
  { id: 'c10', name: 'Hardik P.', age: 16, sport: 'Cricket', school: 'Model School', createdAt: new Date().toISOString() },
  
  // Kabaddi (10)
  { id: 'k1', name: 'Amit Kumar', age: 16, sport: 'Kabaddi', school: 'Rampur High', createdAt: new Date().toISOString() },
  { id: 'k2', name: 'Pardeep N.', age: 17, sport: 'Kabaddi', school: 'Model School', createdAt: new Date().toISOString() },
  { id: 'k3', name: 'Anup Singh', age: 16, sport: 'Kabaddi', school: 'Zilla Parishad School', createdAt: new Date().toISOString() },
  { id: 'k4', name: 'Deepak H.', age: 15, sport: 'Kabaddi', school: 'Vikas Vidhyalaya', createdAt: new Date().toISOString() },
  { id: 'k5', name: 'Manjeet C.', age: 17, sport: 'Kabaddi', school: 'Model School', createdAt: new Date().toISOString() },
  { id: 'k6', name: 'Sandeep N.', age: 16, sport: 'Kabaddi', school: 'Rampur High', createdAt: new Date().toISOString() },
  { id: 'k7', name: 'Rahul C.', age: 16, sport: 'Kabaddi', school: 'Model School', createdAt: new Date().toISOString() },
  { id: 'k8', name: 'Naveen K.', age: 15, sport: 'Kabaddi', school: 'Zilla Parishad School', createdAt: new Date().toISOString() },
  { id: 'k9', name: 'Pawan S.', age: 17, sport: 'Kabaddi', school: 'Model School', createdAt: new Date().toISOString() },
  { id: 'k10', name: 'Siddharth D.', age: 16, sport: 'Kabaddi', school: 'Vikas Vidhyalaya', createdAt: new Date().toISOString() },

  // Athletics (10)
  { id: 'a1', name: 'Neeraj C.', age: 17, sport: 'Athletics', school: 'Zilla Parishad School', createdAt: new Date().toISOString() },
  { id: 'a2', name: 'Hima Das Jr.', age: 15, sport: 'Athletics', school: 'Rampur High', createdAt: new Date().toISOString() },
  { id: 'a3', name: 'Dutee C.', age: 16, sport: 'Athletics', school: 'Model School', createdAt: new Date().toISOString() },
  { id: 'a4', name: 'Milka S.', age: 17, sport: 'Athletics', school: 'Vikas Vidhyalaya', createdAt: new Date().toISOString() },
  { id: 'a5', name: 'PT Usha Jr.', age: 14, sport: 'Athletics', school: 'Zilla Parishad School', createdAt: new Date().toISOString() },
  { id: 'a6', name: 'Avinash S.', age: 16, sport: 'Athletics', school: 'Model School', createdAt: new Date().toISOString() },
  { id: 'a7', name: 'Tajinder P.', age: 17, sport: 'Athletics', school: 'Rampur High', createdAt: new Date().toISOString() },
  { id: 'a8', name: 'Anju Bobby', age: 16, sport: 'Athletics', school: 'Vikas Vidhyalaya', createdAt: new Date().toISOString() },
  { id: 'a9', name: 'Tejaswin S.', age: 15, sport: 'Athletics', school: 'Model School', createdAt: new Date().toISOString() },
  { id: 'a10', name: 'M Sreeshankar', age: 16, sport: 'Athletics', school: 'Zilla Parishad School', createdAt: new Date().toISOString() },
];

const MOCK_TRIALS: Trial[] = MOCK_ATHLETES.flatMap(a => [
  { 
    id: `t-${a.id}-1`, 
    athleteId: a.id, 
    type: a.sport === 'Cricket' ? 'Bowling Speed' : 'Sprint 100m', 
    value: a.sport === 'Cricket' ? 105 + Math.random() * 25 : 11.5 + Math.random() * 3, 
    unit: a.sport === 'Cricket' ? 'km/h' : 's', 
    date: new Date().toISOString() 
  },
]);

export const MOCK_NEWS: NewsItem[] = [
  { id: 'n1', title: 'National U-19 Cricket Selection', content: 'Open trials for national U-19 team starting next month in Mumbai.', date: '2024-06-15', category: 'Selection', location: 'Mumbai' },
  { id: 'n2', title: 'Rural Kabaddi Talent Hunt', content: 'State sports authority is scouting for Kabaddi talent in Haryana districts.', date: '2024-07-01', category: 'Scouting', location: 'Haryana' },
];

export const MOCK_SCHOLARSHIPS: Scholarship[] = [
  { id: 's1', title: 'TOPS Development Group', organization: 'SAI', description: 'Financial assistance for elite athletes preparing for Olympic games.', deadline: '2024-12-31', link: '#' },
  { id: 's2', title: 'Eklavya Sports Scholarship', organization: 'State Board', description: 'Monthly stipend for students who excel in rural sports competitions.', deadline: '2024-08-15', link: '#' },
];

export const LEGENDARY_STORIES: SuccessStory[] = [
  {
    id: 'l1',
    name: 'Neeraj Chopra',
    origin: 'Khandra, Haryana',
    sport: 'Javelin Throw',
    achievement: 'Olympic Gold Medalist',
    story: 'Hailing from a small village in Panipat, Neeraj took up javelin to lose weight. With limited facilities but immense grit, he became the first Indian track and field athlete to win an Olympic gold, proving that rural roots can lead to global peaks.',
    imageSeed: '101'
  },
  {
    id: 'l2',
    name: 'Hima Das',
    origin: 'Dhing, Assam',
    sport: 'Athletics (Sprinting)',
    achievement: 'First Indian Track Gold at IAAF',
    story: 'Known as the "Dhing Express," Hima used to run on muddy rice fields in her village. Her lightning speed took her from rural Assam to the international stage, where she won the 400m gold at the World U20 Championships.',
    imageSeed: '102'
  },
  {
    id: 'l3',
    name: 'Bajrang Punia',
    origin: 'Khudan, Haryana',
    sport: 'Wrestling',
    achievement: 'Olympic Bronze & World Champion',
    story: 'Starting his journey in a local "akhada" in Jhajjar, Bajrang’s family shifted bases and made sacrifices to support his training. His relentless determination in traditional mud pits eventually led him to the Olympic podium in Tokyo.',
    imageSeed: '103'
  },
  {
    id: 'l4',
    name: 'Mirabai Chanu',
    origin: 'Nongpok Kakching, Manipur',
    sport: 'Weightlifting',
    achievement: 'Olympic Silver Medalist',
    story: 'As a child, Mirabai used to carry heavy bundles of firewood in her hilly village. This natural strength, combined with professional training, helped her lift the weight of a billion dreams to win silver at the Tokyo Olympics.',
    imageSeed: '104'
  },
  {
    id: 'l5',
    name: 'Dutee Chand',
    origin: 'Chaka Gopalpur, Odisha',
    sport: 'Athletics (Sprinting)',
    achievement: 'National 100m Record Holder',
    story: 'Coming from a family of weavers in a small Odisha village, Dutee overcame extreme poverty and personal hurdles to become India’s fastest woman. Her story is a testament to the power of resilience against all odds.',
    imageSeed: '105'
  }
];

export const QUOTES = [
  { en: "The harder you work, the harder it is to surrender.", hi: "आप जितनी कड़ी मेहनत करेंगे, हार मानना उतना ही कठिन होगा।" },
  { en: "Gold medals aren't really made of gold. They're made of sweat, determination, and guts.", hi: "स्वर्ण पदक वास्तव में सोने के नहीं बने होते। वे पसीने, दृढ़ संकल्प और साहस से बने होते हैं।" },
  { en: "Don't count the days, make the days count.", hi: "दिनों को मत गिनो, दिनों को सार्थक बनाओ।" },
];

export const db = {
  getAthletes: (): Athlete[] => {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(STORAGE_KEYS.ATHLETES);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.ATHLETES, JSON.stringify(MOCK_ATHLETES));
      return MOCK_ATHLETES;
    }
    return JSON.parse(data);
  },
  
  saveAthlete: (athlete: Athlete) => {
    const athletes = db.getAthletes();
    athletes.push(athlete);
    localStorage.setItem(STORAGE_KEYS.ATHLETES, JSON.stringify(athletes));
  },

  getTrials: (athleteId?: string): Trial[] => {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(STORAGE_KEYS.TRIALS);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.TRIALS, JSON.stringify(MOCK_TRIALS));
      return athleteId ? MOCK_TRIALS.filter(t => t.athleteId === athleteId) : MOCK_TRIALS;
    }
    const trials: Trial[] = JSON.parse(data);
    return athleteId ? trials.filter(t => t.athleteId === athleteId) : trials;
  },

  saveTrial: (trial: Trial) => {
    const trials = db.getTrials();
    trials.push(trial);
    localStorage.setItem(STORAGE_KEYS.TRIALS, JSON.stringify(trials));
  },

  saveBatchTrials: (newTrials: Trial[]) => {
    const trials = db.getTrials();
    const updated = [...trials, ...newTrials];
    localStorage.setItem(STORAGE_KEYS.TRIALS, JSON.stringify(updated));
  },

  getNotes: (athleteId: string): CoachNote[] => {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(STORAGE_KEYS.NOTES);
    if (!data) return [];
    const notes: CoachNote[] = JSON.parse(data);
    return notes.filter(n => n.athleteId === athleteId);
  },

  saveNote: (note: CoachNote) => {
    const data = localStorage.getItem(STORAGE_KEYS.NOTES);
    const notes: CoachNote[] = data ? JSON.parse(data) : [];
    notes.push(note);
    localStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(notes));
  },

  getAlumni: (): AlumniStar[] => {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(STORAGE_KEYS.ALUMNI);
    return data ? JSON.parse(data) : [];
  },

  saveAlumni: (alumni: AlumniStar) => {
    const all = db.getAlumni();
    all.unshift(alumni);
    localStorage.setItem(STORAGE_KEYS.ALUMNI, JSON.stringify(all));
  },

  getTrainingPlans: (athleteId: string): TrainingPlan[] => {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(STORAGE_KEYS.PLANS);
    if (!data) return [];
    const plans: TrainingPlan[] = JSON.parse(data);
    return plans.filter(p => p.athleteId === athleteId);
  },

  saveTrainingPlan: (plan: TrainingPlan) => {
    const data = localStorage.getItem(STORAGE_KEYS.PLANS);
    const plans: TrainingPlan[] = data ? JSON.parse(data) : [];
    plans.push(plan);
    localStorage.setItem(STORAGE_KEYS.PLANS, JSON.stringify(plans));
  },

  getLeaderboard: (trialType: Trial['type']) => {
    const trials = db.getTrials();
    const athletes = db.getAthletes();
    
    const bests: Record<string, Trial> = {};
    trials.filter(t => t.type === trialType).forEach(t => {
      if (!bests[t.athleteId]) {
        bests[t.athleteId] = t;
      } else {
        const isBetter = (trialType.includes('Sprint')) 
          ? t.value < bests[t.athleteId].value 
          : t.value > bests[t.athleteId].value;
        if (isBetter) bests[t.athleteId] = t;
      }
    });

    return Object.values(bests)
      .map(trial => ({
        trial,
        athlete: athletes.find(a => a.id === trial.athleteId)!
      }))
      .filter(item => !!item.athlete)
      .sort((a, b) => {
        return (trialType.includes('Sprint')) 
          ? a.trial.value - b.trial.value 
          : b.trial.value - a.trial.value;
      });
  }
};
