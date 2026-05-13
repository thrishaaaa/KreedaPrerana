"use client";

import { useEffect, useState, useMemo } from "react";
import { useParams } from "next/navigation";
import { db, Athlete, Trial } from "@/app/lib/db";
import { BottomNav } from "@/components/BottomNav";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";
import { Trophy, Calendar, MapPin, Award } from "lucide-react";

export default function AthleteDetailPage() {
  const { id } = useParams();
  const [athlete, setAthlete] = useState<Athlete | null>(null);
  const [trials, setTrials] = useState<Trial[]>([]);

  useEffect(() => {
    const athletes = db.getAthletes();
    const found = athletes.find(a => a.id === id);
    if (found) {
      setAthlete(found);
      setTrials(db.getTrials(found.id));
    }
  }, [id]);

  const chartData = useMemo(() => {
    return trials
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .map(t => ({
        date: new Date(t.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
        value: t.value,
        type: t.type
      }));
  }, [trials]);

  const badges = useMemo(() => {
    const earned = [];
    if (trials.length > 0) earned.push({ name: "Rookie Logger", description: "First trial recorded" });
    if (trials.some(t => t.type === 'Sprint 100m' && t.value < 13)) earned.push({ name: "District Level Ready", description: "Sprint < 13s" });
    if (trials.some(t => t.type === 'High Jump' && t.value > 120)) earned.push({ name: "High Flyer", description: "Jump > 120cm" });
    if (trials.length >= 10) earned.push({ name: "Dedicated Athlete", description: "10+ trials recorded" });
    return earned;
  }, [trials]);

  if (!athlete) return <div className="p-8 text-center">Athlete not found</div>;

  return (
    <div className="pb-24">
      <div className="bg-primary pt-12 pb-8 px-6 rounded-b-[2rem]">
        <h1 className="text-3xl font-headline font-bold text-primary-foreground">{athlete.name}</h1>
        <div className="flex flex-wrap gap-3 mt-4">
          <Badge variant="secondary" className="bg-background/20 text-white border-none">{athlete.sport}</Badge>
          <Badge variant="secondary" className="bg-background/20 text-white border-none">{athlete.age} Years</Badge>
          <div className="flex items-center text-white/80 text-xs mt-1 ml-1">
            <MapPin className="h-3 w-3 mr-1" />
            {athlete.school}
          </div>
        </div>
      </div>

      <div className="px-4 -mt-6 space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <Card>
            <CardContent className="p-4 flex flex-col items-center">
              <span className="text-[10px] uppercase text-muted-foreground font-bold">Best Sprint</span>
              <span className="text-xl font-headline font-bold text-primary">
                {trials.filter(t => t.type === 'Sprint 100m').sort((a, b) => a.value - b.value)[0]?.value || '--'}s
              </span>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex flex-col items-center">
              <span className="text-[10px] uppercase text-muted-foreground font-bold">Best Jump</span>
              <span className="text-xl font-headline font-bold text-accent">
                {trials.filter(t => t.type === 'High Jump').sort((a, b) => b.value - a.value)[0]?.value || '--'}cm
              </span>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-headline flex items-center gap-2">
              <Award className="h-5 w-5 text-primary" /> Milestone Badges
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {badges.length === 0 ? (
                <p className="text-sm text-muted-foreground italic">No badges earned yet. Keep training!</p>
              ) : (
                badges.map((badge, idx) => (
                  <div key={idx} className="flex flex-col items-center p-2 bg-secondary/30 rounded-lg text-center w-[85px]">
                    <Trophy className="h-6 w-6 text-primary mb-1" />
                    <span className="text-[8px] font-bold leading-tight">{badge.name}</span>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        <section className="space-y-4">
          <h2 className="text-lg font-headline font-bold px-1">Talent Curve</h2>
          <Card className="p-4">
            <div className="h-[200px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a2824" vertical={false} />
                  <XAxis dataKey="date" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis fontSize={10} tickLine={false} axisLine={false} hide />
                  <Line type="monotone" dataKey="value" stroke="#EBA247" strokeWidth={3} dot={{ fill: '#EBA247', strokeWidth: 2 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <p className="text-[10px] text-center text-muted-foreground mt-2 uppercase tracking-widest font-bold">Progress Velocity Analysis</p>
          </Card>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-headline font-bold px-1">Trial History</h2>
          <div className="space-y-2">
            {trials.slice().reverse().map(trial => (
              <div key={trial.id} className="flex items-center justify-between p-3 rounded-lg bg-card border border-border">
                <div className="flex items-center gap-3">
                  <div className="bg-secondary p-2 rounded-md">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">{trial.type}</p>
                    <p className="text-[10px] text-muted-foreground uppercase">{new Date(trial.date).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="text-lg font-headline font-bold text-primary">
                  {trial.value}{trial.unit}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <BottomNav />
    </div>
  );
}