"use client";

export type Sport = 'Kabaddi' | 'Athletics' | 'Wrestling' | 'Kho-Kho' | 'Yoga';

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
  type: 'Sprint 100m' | 'High Jump' | 'Long Jump' | 'Vertical Leap';
  value: number; // seconds or cm
  unit: string;
  date: string;
}

const STORAGE_KEYS = {
  ATHLETES: 'kp_athletes',
  TRIALS: 'kp_trials',
};

export const db = {
  getAthletes: (): Athlete[] => {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(STORAGE_KEYS.ATHLETES);
    return data ? JSON.parse(data) : [];
  },
  
  saveAthlete: (athlete: Athlete) => {
    const athletes = db.getAthletes();
    athletes.push(athlete);
    localStorage.setItem(STORAGE_KEYS.ATHLETES, JSON.stringify(athletes));
  },

  getTrials: (athleteId?: string): Trial[] => {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(STORAGE_KEYS.TRIALS);
    const trials: Trial[] = data ? JSON.parse(data) : [];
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
    
    // Group by athlete, get best per athlete
    const bests: Record<string, Trial> = {};
    trials.filter(t => t.type === trialType).forEach(t => {
      if (!bests[t.athleteId]) {
        bests[t.athleteId] = t;
      } else {
        const isBetter = trialType.includes('Sprint') 
          ? t.value < bests[t.athleteId].value // Lower is better for sprint
          : t.value > bests[t.athleteId].value; // Higher is better for jump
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
        return trialType.includes('Sprint') 
          ? a.trial.value - b.trial.value 
          : b.trial.value - a.trial.value;
      });
  }
};