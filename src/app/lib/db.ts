"use client";

export type Sport = 'Cricket' | 'Kabaddi' | 'Athletics' | 'Wrestling' | 'Kho-Kho' | 'Yoga';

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

const STORAGE_KEYS = {
  ATHLETES: 'kp_athletes',
  TRIALS: 'kp_trials',
  NOTES: 'kp_notes',
};

// Seed Data
const MOCK_ATHLETES: Athlete[] = [
  { id: 'c1', name: 'Arjun Singh', age: 15, sport: 'Cricket', school: 'Rampur High', createdAt: new Date().toISOString() },
  { id: 'c2', name: 'Rahul Dravid Jr.', age: 14, sport: 'Cricket', school: 'Vikas Vidhyalaya', createdAt: new Date().toISOString() },
  { id: 'c3', name: 'Sachin Patil', age: 16, sport: 'Cricket', school: 'Zilla Parishad School', createdAt: new Date().toISOString() },
  { id: 'c4', name: 'Virat K.', age: 15, sport: 'Cricket', school: 'Rampur High', createdAt: new Date().toISOString() },
  { id: 'c5', name: 'MS Dhonappa', age: 17, sport: 'Cricket', school: 'Vikas Vidhyalaya', createdAt: new Date().toISOString() },
  { id: 'c6', name: 'Jasprit B.', age: 16, sport: 'Cricket', school: 'Zilla Parishad School', createdAt: new Date().toISOString() },
  { id: 'c7', name: 'Rohit S.', age: 15, sport: 'Cricket', school: 'Rampur High', createdAt: new Date().toISOString() },
  { id: 'c8', name: 'Shikhar D.', age: 14, sport: 'Cricket', school: 'Vikas Vidhyalaya', createdAt: new Date().toISOString() },
  { id: 'c9', name: 'Hardik P.', age: 16, sport: 'Cricket', school: 'Zilla Parishad School', createdAt: new Date().toISOString() },
  { id: 'c10', name: 'Rishabh P.', age: 15, sport: 'Cricket', school: 'Rampur High', createdAt: new Date().toISOString() },
  { id: 'k1', name: 'Amit Kumar', age: 16, sport: 'Kabaddi', school: 'Rampur High', createdAt: new Date().toISOString() },
  { id: 'k2', name: 'Pardeep N.', age: 15, sport: 'Kabaddi', school: 'Vikas Vidhyalaya', createdAt: new Date().toISOString() },
  { id: 'a1', name: 'Neeraj C.', age: 17, sport: 'Athletics', school: 'Zilla Parishad School', createdAt: new Date().toISOString() },
  { id: 'a2', name: 'Hima D.', age: 16, sport: 'Athletics', school: 'Rampur High', createdAt: new Date().toISOString() },
  { id: 'w1', name: 'Bajrang P.', age: 17, sport: 'Wrestling', school: 'Vikas Vidhyalaya', createdAt: new Date().toISOString() },
  { id: 'w2', name: 'Vinesh P.', age: 15, sport: 'Wrestling', school: 'Zilla Parishad School', createdAt: new Date().toISOString() },
  { id: 'kk1', name: 'Sandeep M.', age: 14, sport: 'Kho-Kho', school: 'Rampur High', createdAt: new Date().toISOString() },
  { id: 'kk2', name: 'Pooja G.', age: 16, sport: 'Kho-Kho', school: 'Vikas Vidhyalaya', createdAt: new Date().toISOString() },
  { id: 'y1', name: 'Yoga Guru', age: 15, sport: 'Yoga', school: 'Zilla Parishad School', createdAt: new Date().toISOString() },
  { id: 'y2', name: 'Shanti L.', age: 14, sport: 'Yoga', school: 'Rampur High', createdAt: new Date().toISOString() },
];

const MOCK_TRIALS: Trial[] = MOCK_ATHLETES.flatMap(a => [
  { id: `t-${a.id}-1`, athleteId: a.id, type: a.sport === 'Cricket' ? 'Bowling Speed' : 'Sprint 100m', value: a.sport === 'Cricket' ? 110 + Math.random() * 20 : 12 + Math.random() * 3, unit: a.sport === 'Cricket' ? 'km/h' : 's', date: new Date().toISOString() },
  { id: `t-${a.id}-2`, athleteId: a.id, type: a.sport === 'Cricket' ? 'Batting Score' : 'High Jump', value: a.sport === 'Cricket' ? 40 + Math.random() * 60 : 100 + Math.random() * 50, unit: a.sport === 'Cricket' ? 'runs' : 'cm', date: new Date().toISOString() },
]);

export const MOCK_NEWS: NewsItem[] = [
  { id: 'n1', title: 'National U-19 Cricket Selection', content: 'Open trials for national U-19 team starting next month in Mumbai.', date: '2024-06-15', category: 'Selection', location: 'Mumbai' },
  { id: 'n2', title: 'Rural Kabaddi Talent Hunt', content: 'State sports authority is scouting for Kabaddi talent in Haryana districts.', date: '2024-07-01', category: 'Scouting', location: 'Haryana' },
  { id: 'n3', title: 'District Athletics Meet 2024', content: 'Registration open for the upcoming district athletics championship.', date: '2024-05-20', category: 'Trial', location: 'Pune' },
];

export const MOCK_SCHOLARSHIPS: Scholarship[] = [
  { id: 's1', title: 'TOPS Development Group', organization: 'SAI', description: 'Financial assistance for elite athletes preparing for Olympic games.', deadline: '2024-12-31', link: '#' },
  { id: 's2', title: 'Eklavya Sports Scholarship', organization: 'State Board', description: 'Monthly stipend for students who excel in rural sports competitions.', deadline: '2024-08-15', link: '#' },
  { id: 's3', title: 'Rural Talent Support Scheme', organization: 'NGO', description: 'Support for sports equipment and travel for district-level athletes.', deadline: '2024-09-30', link: '#' },
];

export const QUOTES = [
  { en: "The harder you work, the harder it is to surrender.", hi: "आप जितनी कड़ी मेहनत करेंगे, हार मानना उतना ही कठिन होगा।" },
  { en: "Gold medals aren't really made of gold. They're made of sweat, determination, and a hard-to-find alloy called guts.", hi: "स्वर्ण पदक वास्तव में सोने के नहीं बने होते। वे पसीने, दृढ़ संकल्प और साहस से बने होते हैं।" },
  { en: "A trophy carries dust. Memories last forever.", hi: "ट्रॉफी पर धूल जम जाती है। यादें हमेशा के लिए रहती हैं।" },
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
