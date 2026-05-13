"use client";

import { useEffect, useState } from "react";
import { db, Athlete, Trial } from "@/app/lib/db";
import { BottomNav } from "@/components/BottomNav";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { aiPerformanceInsight, AiPerformanceInsightOutput } from "@/ai/flows/ai-performance-insight";
import { suggestPersonalizedDrills, PersonalizedDrillSuggestionOutput } from "@/ai/flows/ai-personalized-drill-suggestion";
import { BrainCircuit, Loader2, Sparkles, Target, ListChecks, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function AiScoutPage() {
  const [athletes, setAthletes] = useState<Athlete[]>([]);
  const [selectedAthleteId, setSelectedAthleteId] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [insight, setInsight] = useState<AiPerformanceInsightOutput | null>(null);
  const [drills, setDrills] = useState<PersonalizedDrillSuggestionOutput | null>(null);

  useEffect(() => {
    setAthletes(db.getAthletes());
  }, []);

  const handleAnalyze = async () => {
    if (!selectedAthleteId) return;
    
    setLoading(true);
    setInsight(null);
    setDrills(null);

    const athlete = athletes.find(a => a.id === selectedAthleteId)!;
    const athleteTrials = db.getTrials(athlete.id);

    try {
      const performanceInsight = await aiPerformanceInsight({
        athleteName: athlete.name,
        sport: athlete.sport,
        trialData: athleteTrials.map(t => ({
          date: t.date,
          type: t.type,
          value: t.value,
          unit: t.unit
        }))
      });

      setInsight(performanceInsight);

      const drillSuggestions = await suggestPersonalizedDrills({
        athleteName: athlete.name,
        sport: athlete.sport,
        performanceAnalysis: performanceInsight.overallAnalysis
      });

      setDrills(drillSuggestions);
    } catch (error) {
      console.error("AI Analysis failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 space-y-6 pb-24">
      <header className="py-4">
        <h1 className="text-2xl font-headline font-bold">AI Scout</h1>
        <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Data-Driven Performance Insights</p>
      </header>

      <Card className="bg-secondary/20 border-none">
        <CardContent className="p-4 space-y-4">
          <div className="space-y-2">
            <Select value={selectedAthleteId} onValueChange={setSelectedAthleteId}>
              <SelectTrigger className="bg-background h-12">
                <SelectValue placeholder="Select athlete to scout..." />
              </SelectTrigger>
              <SelectContent>
                {athletes.map(a => (
                  <SelectItem key={a.id} value={a.id}>{a.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button 
            className="w-full h-12 gap-2 text-lg font-headline" 
            onClick={handleAnalyze} 
            disabled={!selectedAthleteId || loading}
          >
            {loading ? <Loader2 className="animate-spin h-5 w-5" /> : <BrainCircuit className="h-5 w-5" />}
            {loading ? "SCOUTING..." : "START SCOUTING"}
          </Button>
        </CardContent>
      </Card>

      {insight && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Card className="bg-primary/5 border-primary/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm uppercase tracking-wider font-bold flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" /> Overall Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed">{insight.overallAnalysis}</p>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 gap-4">
            <Card className="border-green-500/20 bg-green-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs uppercase font-bold flex items-center gap-2 text-green-500">
                  <Target className="h-4 w-4" /> Key Strengths
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-1">
                {insight.strengths.map((s, i) => (
                  <div key={i} className="flex gap-2 text-sm items-start">
                    <span className="text-green-500 mt-1">•</span>
                    <span>{s}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-accent/20 bg-accent/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs uppercase font-bold flex items-center gap-2 text-accent">
                  <ArrowUpRight className="h-4 w-4" /> Areas to Focus
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-1">
                {insight.areasForImprovement.map((s, i) => (
                  <div key={i} className="flex gap-2 text-sm items-start">
                    <span className="text-accent mt-1">•</span>
                    <span>{s}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {drills && (
            <div className="space-y-4">
              <h2 className="text-lg font-headline font-bold flex items-center gap-2">
                <ListChecks className="h-5 w-5 text-primary" /> Recommended Drills
              </h2>
              <div className="space-y-3">
                {drills.drills.map((drill, idx) => (
                  <Card key={idx} className="bg-card">
                    <CardContent className="p-4 space-y-2">
                      <div className="flex justify-between items-start">
                        <h3 className="font-bold text-primary">{drill.name}</h3>
                        <Badge variant="secondary" className="text-[9px] uppercase">{drill.targetSkill}</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">{drill.description}</p>
                      <div className="pt-2 border-t border-border mt-2">
                        <p className="text-[10px] italic text-muted-foreground">Reasoning: {drill.reasoning}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {!insight && !loading && (
        <div className="flex flex-col items-center justify-center py-20 text-center opacity-30">
          <BrainCircuit className="h-16 w-16 mb-4" />
          <p className="text-sm font-headline uppercase tracking-widest">Select an athlete to see AI scouting results</p>
        </div>
      )}

      <BottomNav />
    </div>
  );
}