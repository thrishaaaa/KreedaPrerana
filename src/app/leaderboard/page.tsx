"use client";

import { useEffect, useState } from "react";
import { db, Athlete, Trial } from "@/app/lib/db";
import { BottomNav } from "@/components/BottomNav";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Trophy, Crown } from "lucide-react";
import { cn } from "@/lib/utils";

export default function LeaderboardPage() {
  const [trialType, setTrialType] = useState<Trial['type']>('Bowling Speed');
  const [boardData, setBoardData] = useState<any[]>([]);

  useEffect(() => {
    setBoardData(db.getLeaderboard(trialType));
  }, [trialType]);

  return (
    <div className="p-4 space-y-6 pb-24">
      <header className="py-4">
        <h1 className="text-2xl font-headline font-bold">Leaderboards</h1>
        <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Cricket & Rural Talent Rankings</p>
      </header>

      <Tabs value={trialType} onValueChange={(v) => setTrialType(v as Trial['type'])} className="w-full">
        <TabsList className="w-full bg-secondary/50 h-12 p-1 overflow-x-auto">
          <TabsTrigger value="Bowling Speed" className="flex-1 text-[9px] uppercase font-bold px-1">Bowling</TabsTrigger>
          <TabsTrigger value="Batting Score" className="flex-1 text-[9px] uppercase font-bold px-1">Batting</TabsTrigger>
          <TabsTrigger value="Sprint 100m" className="flex-1 text-[9px] uppercase font-bold px-1">Sprint</TabsTrigger>
          <TabsTrigger value="Long Jump" className="flex-1 text-[9px] uppercase font-bold px-1">Jump</TabsTrigger>
        </TabsList>

        <TabsContent value={trialType} className="mt-6 space-y-3">
          {boardData.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground">No data for this category yet.</div>
          ) : (
            boardData.map((item, index) => {
              return (
                <Card key={item.trial.id} className={cn(
                  "border-none transition-all",
                  index === 0 ? "bg-primary/20 scale-105 my-4 ring-2 ring-primary" : "bg-card"
                )}>
                  <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <span className={cn(
                          "flex items-center justify-center h-8 w-8 rounded-full font-headline font-bold text-sm",
                          index === 0 ? "bg-primary text-primary-foreground" : 
                          index === 1 ? "bg-slate-300 text-slate-800" :
                          index === 2 ? "bg-orange-600 text-white" : "bg-secondary text-muted-foreground"
                        )}>
                          {index + 1}
                        </span>
                        {index === 0 && <Crown className="h-4 w-4 absolute -top-3 -right-1 text-primary rotate-12" />}
                      </div>
                      <div>
                        <h3 className="font-bold text-sm">{item.athlete.name}</h3>
                        <p className="text-[10px] text-muted-foreground uppercase">{item.athlete.school}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-headline font-bold text-lg text-primary">
                        {item.trial.value}{item.trial.unit}
                      </div>
                      <div className="text-[8px] text-muted-foreground uppercase font-bold">Personal Best</div>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </TabsContent>
      </Tabs>

      <BottomNav />
    </div>
  );
}
