"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BottomNav } from "@/components/BottomNav";
import { db, Athlete, Trial } from "@/app/lib/db";
import { Trophy, Users, History, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function DashboardPage() {
  const [athletes, setAthletes] = useState<Athlete[]>([]);
  const [trials, setTrials] = useState<Trial[]>([]);

  useEffect(() => {
    setAthletes(db.getAthletes());
    setTrials(db.getTrials());
  }, []);

  return (
    <div className="p-4 space-y-6">
      <header className="flex flex-col gap-1 py-4">
        <h1 className="text-3xl font-headline font-bold text-primary">KREEDAPRERANA</h1>
        <p className="text-muted-foreground text-sm uppercase tracking-widest font-medium">Rural Talent Tracker</p>
      </header>

      <div className="grid grid-cols-2 gap-4">
        <Card className="bg-secondary/30 border-none">
          <CardContent className="p-4 flex flex-col items-center justify-center text-center">
            <Users className="h-6 w-6 text-primary mb-2" />
            <span className="text-2xl font-headline font-bold">{athletes.length}</span>
            <span className="text-[10px] uppercase text-muted-foreground">Athletes</span>
          </CardContent>
        </Card>
        <Card className="bg-secondary/30 border-none">
          <CardContent className="p-4 flex flex-col items-center justify-center text-center">
            <History className="h-6 w-6 text-accent mb-2" />
            <span className="text-2xl font-headline font-bold">{trials.length}</span>
            <span className="text-[10px] uppercase text-muted-foreground">Total Trials</span>
          </CardContent>
        </Card>
      </div>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-headline font-bold">Recent Activity</h2>
          <Zap className="h-4 w-4 text-primary" />
        </div>
        {trials.length === 0 ? (
          <Card className="bg-transparent border-dashed border-2 border-border">
            <CardContent className="p-8 text-center text-muted-foreground text-sm">
              No trials recorded yet. Head to the Logger to start!
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {trials.slice(-5).reverse().map((trial) => {
              const athlete = athletes.find(a => a.id === trial.athleteId);
              return (
                <div key={trial.id} className="flex items-center justify-between bg-card p-3 rounded-lg border border-border shadow-sm">
                  <div className="flex flex-col">
                    <span className="font-bold text-sm">{athlete?.name || "Unknown"}</span>
                    <span className="text-xs text-muted-foreground uppercase">{trial.type}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-headline font-bold text-primary">{trial.value}{trial.unit}</span>
                    <div className="text-[10px] text-muted-foreground">{new Date(trial.date).toLocaleDateString()}</div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-headline font-bold">Top Highlights</h2>
        <Card className="bg-primary/10 border-primary/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="bg-primary p-2 rounded-full">
                <Trophy className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase">Target to Beat</p>
                <p className="font-bold">Sprint 100m: 11.2s</p>
              </div>
              <Badge variant="secondary" className="ml-auto text-[10px] uppercase">District Level Ready</Badge>
            </div>
          </CardContent>
        </Card>
      </section>

      <BottomNav />
    </div>
  );
}