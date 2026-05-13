"use client";

import { useEffect, useState, useRef } from "react";
import { db, Athlete, Trial } from "@/app/lib/db";
import { BottomNav } from "@/components/BottomNav";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Play, Pause, RotateCcw, Save, Timer, Ruler, Target } from "lucide-react";

type TrialType = Trial['type'];

export default function LoggerPage() {
  const { toast } = useToast();
  const [athletes, setAthletes] = useState<Athlete[]>([]);
  const [selectedAthleteId, setSelectedAthleteId] = useState<string>("");
  const [trialType, setTrialType] = useState<TrialType>('Bowling Speed');
  const [manualValue, setManualValue] = useState("");

  // Stopwatch state
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setAthletes(db.getAthletes());
  }, []);

  const toggleTimer = () => {
    if (running) {
      if (timerRef.current) clearInterval(timerRef.current);
    } else {
      const startTime = Date.now() - time;
      timerRef.current = setInterval(() => {
        setTime(Date.now() - startTime);
      }, 10);
    }
    setRunning(!running);
  };

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setTime(0);
    setRunning(false);
  };

  const handleSaveTrial = () => {
    if (!selectedAthleteId) {
      toast({ title: "Error", description: "Select an athlete first", variant: "destructive" });
      return;
    }

    let finalValue = 0;
    let unit = "";

    if (trialType.includes('Sprint')) {
      finalValue = parseFloat((time / 1000).toFixed(2));
      unit = "s";
    } else {
      finalValue = parseFloat(manualValue);
      unit = trialType === 'Bowling Speed' ? 'km/h' : 'runs';
      if (trialType === 'High Jump' || trialType === 'Long Jump' || trialType === 'Vertical Leap') {
        unit = 'cm';
      }
    }

    if (isNaN(finalValue) || finalValue <= 0) {
      toast({ title: "Error", description: "Invalid performance value", variant: "destructive" });
      return;
    }

    const newTrial: Trial = {
      id: Math.random().toString(36).substring(7),
      athleteId: selectedAthleteId,
      type: trialType,
      value: finalValue,
      unit,
      date: new Date().toISOString(),
    };

    db.saveTrial(newTrial);
    toast({ title: "Saved!", description: `Recorded ${finalValue}${unit} for athlete.` });
    
    resetTimer();
    setManualValue("");
  };

  const formattedTime = (time / 1000).toFixed(2);

  return (
    <div className="p-4 space-y-6">
      <header className="py-4">
        <h1 className="text-2xl font-headline font-bold">Trial Logger</h1>
        <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Cricket & Rural Sports Metrics</p>
      </header>

      <Card className="bg-secondary/20 border-none">
        <CardContent className="p-4 space-y-4">
          <div className="space-y-2">
            <Label className="text-[10px] font-bold uppercase tracking-wider">Select Athlete</Label>
            <Select value={selectedAthleteId} onValueChange={setSelectedAthleteId}>
              <SelectTrigger className="bg-background h-12">
                <SelectValue placeholder="Choose athlete..." />
              </SelectTrigger>
              <SelectContent>
                {athletes.map(a => (
                  <SelectItem key={a.id} value={a.id}>{a.name} ({a.sport})</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-[10px] font-bold uppercase tracking-wider">Trial Category</Label>
            <Select value={trialType} onValueChange={(v) => setTrialType(v as TrialType)}>
              <SelectTrigger className="bg-background h-12">
                <SelectValue placeholder="Trial type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Bowling Speed">Bowling Speed (km/h)</SelectItem>
                <SelectItem value="Batting Score">Batting Score (Runs)</SelectItem>
                <SelectItem value="Sprint 20m">Sprint 20m (Running between wickets)</SelectItem>
                <SelectItem value="Sprint 100m">Sprint 100m</SelectItem>
                <SelectItem value="High Jump">High Jump</SelectItem>
                <SelectItem value="Long Jump">Long Jump</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {trialType.includes('Sprint') ? (
        <Card className="bg-card border-2 border-primary/20">
          <CardContent className="p-8 flex flex-col items-center gap-6">
            <div className="text-6xl font-headline font-bold tabular-nums tracking-tighter text-primary">
              {formattedTime}<span className="text-2xl text-muted-foreground ml-1">s</span>
            </div>
            <div className="flex gap-4 w-full">
              <Button 
                className="flex-1 h-16 rounded-2xl text-lg font-headline gap-2" 
                onClick={toggleTimer}
                variant={running ? "destructive" : "default"}
              >
                {running ? <Pause /> : <Play />} {running ? "STOP" : "START"}
              </Button>
              <Button 
                variant="outline" 
                className="h-16 w-16 rounded-2xl border-2" 
                onClick={resetTimer}
              >
                <RotateCcw className="h-6 w-6" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card className="bg-card border-2 border-accent/20">
          <CardContent className="p-8 space-y-4">
            <div className="flex flex-col items-center gap-2">
              {trialType === 'Bowling Speed' ? <Target className="h-8 w-8 text-accent" /> : <Ruler className="h-8 w-8 text-accent" />}
              <Label className="font-headline text-lg">
                {trialType === 'Bowling Speed' ? 'Speed (km/h)' : trialType === 'Batting Score' ? 'Score (Runs)' : 'Result (cm)'}
              </Label>
            </div>
            <Input 
              type="number" 
              className="h-20 text-4xl text-center font-headline font-bold text-accent bg-secondary/30" 
              placeholder="000"
              value={manualValue}
              onChange={(e) => setManualValue(e.target.value)}
            />
          </CardContent>
        </Card>
      )}

      <Button 
        className="w-full h-16 rounded-2xl text-xl font-headline shadow-xl shadow-primary/10" 
        onClick={handleSaveTrial}
      >
        <Save className="mr-2 h-6 w-6" /> SAVE TRIAL
      </Button>

      <BottomNav />
    </div>
  );
}
