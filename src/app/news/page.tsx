"use client";

import { BottomNav } from "@/components/BottomNav";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Newspaper, MapPin, Calendar, ArrowLeft } from "lucide-react";
import { MOCK_NEWS } from "@/app/lib/db";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NewsPage() {
  return (
    <div className="p-4 space-y-6 pb-24">
      <header className="py-4 flex items-center gap-4">
        <Link href="/">
          <Button variant="ghost" size="icon" className="rounded-full">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-headline font-bold">Scouting Feed</h1>
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Latest Trials & Opportunities</p>
        </div>
      </header>

      <div className="space-y-4">
        {MOCK_NEWS.map((item) => (
          <Card key={item.id} className="bg-card border-none shadow-md overflow-hidden">
            <div className="bg-primary/20 h-1" />
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start mb-2">
                <Badge variant="outline" className="text-[9px] uppercase border-primary/50 text-primary">{item.category}</Badge>
                <div className="flex items-center text-[10px] text-muted-foreground">
                  <Calendar className="h-3 w-3 mr-1" />
                  {item.date}
                </div>
              </div>
              <CardTitle className="text-lg font-headline">{item.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">{item.content}</p>
              <div className="flex items-center text-xs font-bold text-primary">
                <MapPin className="h-3 w-3 mr-1" />
                {item.location}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="text-center py-8 opacity-50">
        <Newspaper className="h-12 w-12 mx-auto mb-2" />
        <p className="text-xs font-headline uppercase">Feed updated daily from national boards</p>
      </div>

      <BottomNav />
    </div>
  );
}
