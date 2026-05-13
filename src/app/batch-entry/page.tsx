"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { db, Athlete, Trial, Sport } from "@/app/lib/db";
import { BottomNav } from "@/components/BottomNav";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Save, Users, ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";

function BatchEntryContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { toast } = useToast();
  
  const initialSport = (searchParams.get('sport') as Sport) || 'Cricket';
  const [selectedSport, setSelectedSport] = useState<Sport>(initialSport);
  const [athletes, setAthletes] = useState<Athlete[]>([]);
  const [values, setValues] = useState<Record<string, string>>({});
  const [trialType, setTrialType] = useState<Trial['type']>('Bowling Speed');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const all = db.getAthletes();
    const filtered = all.filter(a => a.sport === selectedSport);
    setAthletes(filtered);
    
    // Set default trial type based on sport
    if (selectedSport === 'Cricket') setTrialType('Bowling Speed');
    else if (selectedSport === 'Athletics') setTrialType('Sprint 100m');
    else setTrialType('Long Jump');
  }, [selectedSport]);

  const handleSaveBatch = () => {
    const entries = Object.entries(values).filter(([_, val]) => val.trim() !== "");
    if (entries.length === 0) {
      toast({ title: "No entries", description: "Please enter at least one performance record.", variant: "destructive" });
      return;
    }

    setLoading(true);
    const newTrials: Trial[] = entries.map(([id, val]) => ({
      id: Math.random().toString(36).substring(7),
      athleteId: id,
      type: trialType,
      value: parseFloat(val),
      unit: trialType === 'Bowling Speed' ? 'km/h' : trialType === 'Batting Score' ? 'runs' : 's',
      date: new Date().toISOString(),
    }));

    setTimeout(() => {
      db.saveBatchTrials(newTrials);
      setLoading(false);
      toast({ title: "Batch Saved", description: `Successfully recorded ${newTrials.length} trials.` });
      router.push("/");
    }, 1000);
  };

  const updateValue = (id: string, val: string) => {
    setValues(prev => ({ ...prev, [id]: val }));
  };

  return (
    <div className="p-4 space-y-6 pb-24">
      <header className="py-4 flex items-center gap-4">
        <Link href="/athletes">
          <Button variant="ghost" size="icon" className="rounded-full">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-headline font-bold">Batch Entry</h1>
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Record Class Performance</p>
        </div>
      </header>

      <Card className="bg-secondary/20 border-none">
        <CardContent className="p-4 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-[10px] font-bold uppercase">Sport</Label>
              <Select value={selectedSport} onValueChange={(v) => setSelectedSport(v as Sport)}>
                <SelectTrigger className="bg-background">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Cricket">Cricket</SelectItem>
                  <SelectItem value="Athletics">Athletics</SelectItem>
                  <SelectItem value="Kabaddi">Kabaddi</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] font-bold uppercase">Metric</Label>
              <Select value={trialType} onValueChange={(v) => setTrialType(v as Trial['type'])}>
                <SelectTrigger className="bg-background">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {selectedSport === 'Cricket' ? (
                    <>
                      <SelectItem value="Bowling Speed">Bowling Speed</SelectItem>
                      <SelectItem value="Batting Score">Batting Score</SelectItem>
                    </>
                  ) : (
                    <>
                      <SelectItem value="Sprint 100m">Sprint 100m</SelectItem>
                      <SelectItem value="Long Jump">Long Jump</SelectItem>
                    </>
                  )}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-2">
        <h2 className="text-sm font-headline font-bold flex items-center gap-2 mb-2">
          <Users className="h-4 w-4" /> Athlete List ({athletes.length})
        </h2>
        {athletes.map((athlete) => (
          <div key={athlete.id} className="flex items-center justify-between p-3 bg-card border border-border rounded-lg gap-4">
            <div className="flex-1 min-w-0">
              <p className="font-bold text-sm truncate">{athlete.name}</p>
              <p className="text-[10px] text-muted-foreground uppercase">{athlete.school}</p>
            </div>
            <Input 
              type="number" 
              className="w-24 bg-secondary/30 h-10 text-right font-bold" 
              placeholder="0.0" 
              value={values[athlete.id] || ""}
              onChange={(e) => updateValue(athlete.id, e.target.value)}
            />
          </div>
        ))}
      </div>

      <Button 
        className="w-full h-14 rounded-xl text-lg font-headline gap-2 fixed bottom-20 left-4 right-4 max-w-md mx-auto shadow-2xl z-40" 
        onClick={handleSaveBatch}
        disabled={loading}
      >
        {loading ? <Loader2 className="animate-spin" /> : <Save className="h-5 w-5" />}
        {loading ? "SAVING..." : "SAVE BATCH RECORDS"}
      </Button>

      <BottomNav />
    </div>
  );
}

export default function BatchEntryPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading...</div>}>
      <BatchEntryContent />
    </Suspense>
  );
}
