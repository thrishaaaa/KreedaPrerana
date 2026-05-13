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

const STORAGE_KEYS = {
  ATHLETES: 'kp_athletes',
  TRIALS: 'kp_trials',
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
