
"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { BottomNav } from "@/components/BottomNav";
import { db, Athlete, Trial, QUOTES, MOCK_NEWS, MOCK_SCHOLARSHIPS } from "@/app/lib/db";
import { Trophy, Users, History, Zap, Newspaper, GraduationCap, Quote, Sparkles, BrainCircuit } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export default function DashboardPage() {
  const [athletes, setAthletes] = useState<Athlete[]>([]);
  const [trials, setTrials] = useState<Trial[]>([]);
  const [quote, setQuote] = useState(QUOTES[0]);

  useEffect(() => {
    setAthletes(db.getAthletes());
    setTrials(db.getTrials());
    setQuote(QUOTES[Math.floor(Math.random() * QUOTES.length)]);
  }, []);

  return (
    <div className="p-4 space-y-6 pb-24">
      <header className="flex flex-col gap-1 py-4">
        <h1 className="text-3xl font-headline font-bold text-primary">KREEDAPRERANA</h1>
        <p className="text-muted-foreground text-sm uppercase tracking-widest font-medium">Rural Talent Tracker</p>
      </header>

      {/* Motivational Quote */}
      <Card className="bg-primary/5 border-primary/20 overflow-hidden relative">
        <Quote className="absolute -right-2 -top-2 h-16 w-16 text-primary/10 rotate-12" />
        <CardContent className="p-4 space-y-2">
          <p className="font-headline font-bold text-sm italic">"{quote.en}"</p>
          <p className="text-xs text-muted-foreground">{quote.hi}</p>
        </CardContent>
      </Card>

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

      <div className="grid grid-cols-2 gap-4">
        <Link href="/success-stories" className="col-span-2">
          <Card className="bg-gradient-to-r from-primary/20 to-accent/10 border-none hover:opacity-90 transition-opacity">
            <CardContent className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-primary h-10 w-10 rounded-full flex items-center justify-center">
                  <Sparkles className="h-5 w-5 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-sm font-bold font-headline uppercase">Victory Stories</h3>
                  <p className="text-[10px] text-muted-foreground">Learn from rural legends</p>
                </div>
              </div>
              <Trophy className="h-5 w-5 text-primary opacity-50" />
            </CardContent>
          </Card>
        </Link>
        <Link href="/news">
          <Card className="bg-card border-none hover:bg-secondary/50 transition-colors">
            <CardContent className="p-4 flex flex-col items-center text-center">
              <Newspaper className="h-5 w-5 text-blue-400 mb-2" />
              <span className="text-[10px] font-bold uppercase">News & Scouting</span>
            </CardContent>
          </Card>
        </Link>
        <Link href="/ai-scout">
          <Card className="bg-card border-none hover:bg-secondary/50 transition-colors">
            <CardContent className="p-4 flex flex-col items-center text-center">
              <BrainCircuit className="h-5 w-5 text-purple-400 mb-2" />
              <span className="text-[10px] font-bold uppercase">AI Analysis</span>
            </CardContent>
          </Card>
        </Link>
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
            {trials.slice(-3).reverse().map((trial) => {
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
        <h2 className="text-lg font-headline font-bold">Latest Scouting Feed</h2>
        <Card className="bg-secondary/20 border-none">
          <CardContent className="p-4 space-y-3">
            {MOCK_NEWS.slice(0, 1).map(item => (
              <div key={item.id} className="space-y-1">
                <div className="flex justify-between items-start">
                  <h3 className="text-sm font-bold">{item.title}</h3>
                  <Badge className="text-[8px]">{item.category}</Badge>
                </div>
                <p className="text-[10px] text-muted-foreground line-clamp-1">{item.content}</p>
                <Link href="/news" className="text-[10px] text-primary font-bold uppercase">Read More</Link>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <BottomNav />
    </div>
  );
}
