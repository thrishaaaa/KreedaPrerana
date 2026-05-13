
"use client";

import { useEffect, useState } from "react";
import { db, LEGENDARY_STORIES, SuccessStory, AlumniStar } from "@/app/lib/db";
import { BottomNav } from "@/components/BottomNav";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Trophy, Star, MapPin, User, Plus, Quote, ArrowLeft, GraduationCap } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function SuccessStoriesPage() {
  const [alumni, setAlumni] = useState<AlumniStar[]>([]);
  const [isAddAlumniOpen, setIsAddAlumniOpen] = useState(false);
  
  // Form State
  const [name, setName] = useState("");
  const [school, setSchool] = useState("");
  const [achievement, setAchievement] = useState("");

  useEffect(() => {
    setAlumni(db.getAlumni());
  }, []);

  const handleAddAlumni = () => {
    const newStar: AlumniStar = {
      id: Math.random().toString(36).substring(7),
      name,
      school,
      achievement,
      date: new Date().toISOString(),
    };
    db.saveAlumni(newStar);
    setAlumni([newStar, ...alumni]);
    setIsAddAlumniOpen(false);
    setName(""); setSchool(""); setAchievement("");
  };

  return (
    <div className="p-4 space-y-6 pb-24">
      <header className="py-4 flex items-center gap-4">
        <Link href="/">
          <Button variant="ghost" size="icon" className="rounded-full">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-headline font-bold">Success Stories</h1>
          <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Inspiration from the soil</p>
        </div>
      </header>

      <section className="space-y-4">
        <div className="flex items-center gap-2 mb-2">
          <Trophy className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-headline font-bold">National Legends</h2>
        </div>
        
        {LEGENDARY_STORIES.map((story) => (
          <Card key={story.id} className="overflow-hidden border-none shadow-lg bg-card group">
            <div className="relative h-48 w-full bg-secondary/50">
              <Image 
                src={`https://picsum.photos/seed/${story.imageSeed}/600/400`} 
                alt={story.name} 
                fill 
                className="object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                data-ai-hint="athlete training"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <Badge className="mb-2 bg-primary text-primary-foreground font-bold">{story.sport}</Badge>
                <h3 className="text-xl font-headline font-bold text-white">{story.name}</h3>
                <div className="flex items-center text-white/80 text-[10px] font-bold uppercase tracking-wider">
                  <MapPin className="h-3 w-3 mr-1" /> {story.origin}
                </div>
              </div>
            </div>
            <CardContent className="p-4 space-y-3">
              <p className="text-sm font-bold text-primary flex items-center gap-2">
                <Star className="h-4 w-4 fill-primary" /> {story.achievement}
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3 italic">
                "{story.story}"
              </p>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm" className="w-full text-xs font-bold uppercase tracking-wider">
                    Read Full Journey
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-[90vw] rounded-xl">
                  <DialogHeader>
                    <DialogTitle className="font-headline text-xl">{story.name}&apos;s Path</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="bg-primary/10 p-4 rounded-lg">
                      <Quote className="h-8 w-8 text-primary/20 mb-2" />
                      <p className="text-sm leading-relaxed italic">&quot;{story.story}&quot;</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <Label className="text-[10px] uppercase font-bold text-muted-foreground">Achievement</Label>
                        <p className="text-xs font-bold">{story.achievement}</p>
                      </div>
                      <div className="space-y-1">
                        <Label className="text-[10px] uppercase font-bold text-muted-foreground">Origins</Label>
                        <p className="text-xs font-bold">{story.origin}</p>
                      </div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="space-y-4 pt-4 border-t border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-accent" />
            <h2 className="text-lg font-headline font-bold">Alumni Stars</h2>
          </div>
          <Dialog open={isAddAlumniOpen} onOpenChange={setIsAddAlumniOpen}>
            <DialogTrigger asChild>
              <Button size="sm" variant="outline" className="gap-1 h-8 text-[10px] font-bold uppercase">
                <Plus className="h-3 w-3" /> Add Local Star
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-[90vw] rounded-xl">
              <DialogHeader>
                <DialogTitle className="font-headline">Record Local Success</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Athlete Name</Label>
                  <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Rahul Patil" />
                </div>
                <div className="space-y-2">
                  <Label>School / Village</Label>
                  <Input value={school} onChange={(e) => setSchool(e.target.value)} placeholder="e.g. Rampur Primary" />
                </div>
                <div className="space-y-2">
                  <Label>Achievement</Label>
                  <Input value={achievement} onChange={(e) => setAchievement(e.target.value)} placeholder="e.g. Selected for District U-14" />
                </div>
              </div>
              <DialogFooter>
                <Button className="w-full h-12 text-lg font-headline" onClick={handleAddAlumni} disabled={!name || !achievement}>
                  Publish Story
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {alumni.length === 0 ? (
          <Card className="border-dashed bg-transparent">
            <CardContent className="p-8 text-center text-xs text-muted-foreground italic">
              No local success stories recorded yet. Be the first!
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-3">
            {alumni.map((star) => (
              <Card key={star.id} className="bg-secondary/20 border-none">
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-accent/20 h-10 w-10 rounded-full flex items-center justify-center">
                      <User className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm">{star.name}</h4>
                      <p className="text-[10px] text-muted-foreground uppercase">{star.school}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="outline" className="text-[8px] bg-background border-accent/20 text-accent">
                      {star.achievement}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      <BottomNav />
    </div>
  );
}
