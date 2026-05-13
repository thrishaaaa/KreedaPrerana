"use client";

import { BottomNav } from "@/components/BottomNav";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Timer, ExternalLink, ArrowLeft } from "lucide-react";
import { MOCK_SCHOLARSHIPS } from "@/app/lib/db";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ScholarshipsPage() {
  return (
    <div className="p-4 space-y-6 pb-24">
      <header className="py-4 flex items-center gap-4">
        <Link href="/">
          <Button variant="ghost" size="icon" className="rounded-full">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-headline font-bold">Scholarships</h1>
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Financial Support for Athletes</p>
        </div>
      </header>

      <div className="space-y-4">
        {MOCK_SCHOLARSHIPS.map((s) => (
          <Card key={s.id} className="bg-card border-none shadow-md">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[10px] font-bold text-primary uppercase">{s.organization}</span>
                <Badge variant="destructive" className="text-[8px] uppercase">
                  <Timer className="h-2 w-2 mr-1" /> Deadline: {s.deadline}
                </Badge>
              </div>
              <CardTitle className="text-lg font-headline">{s.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">{s.description}</p>
              <Button asChild className="w-full gap-2 font-headline uppercase text-xs">
                <a href={s.link} target="_blank" rel="noopener noreferrer">
                  Apply Now <ExternalLink className="h-3 w-3" />
                </a>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <BottomNav />
    </div>
  );
}
