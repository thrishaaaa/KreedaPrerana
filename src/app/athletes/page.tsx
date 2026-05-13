"use client";

import { useEffect, useState } from "react";
import { db, Athlete, Sport } from "@/app/lib/db";
import { BottomNav } from "@/components/BottomNav";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UserPlus, Search, ChevronRight } from "lucide-react";
import Link from "next/link";

const SPORTS: Sport[] = ['Kabaddi', 'Athletics', 'Kho-Kho', 'Wrestling', 'Yoga'];

export default function AthletesPage() {
  const [athletes, setAthletes] = useState<Athlete[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddOpen, setIsAddOpen] = useState(false);

  // Form State
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [sport, setSport] = useState<Sport>('Athletics');
  const [school, setSchool] = useState("");

  useEffect(() => {
    setAthletes(db.getAthletes());
  }, []);

  const handleAddAthlete = () => {
    const newAthlete: Athlete = {
      id: Math.random().toString(36).substring(7),
      name,
      age: parseInt(age),
      sport,
      school,
      createdAt: new Date().toISOString(),
    };
    db.saveAthlete(newAthlete);
    setAthletes([...athletes, newAthlete]);
    setIsAddOpen(false);
    // Reset form
    setName(""); setAge(""); setSchool("");
  };

  const filteredAthletes = athletes.filter(a => 
    a.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    a.school.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-4 space-y-6">
      <header className="flex items-center justify-between py-4">
        <h1 className="text-2xl font-headline font-bold">Athletes</h1>
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button size="icon" className="rounded-full h-12 w-12 shadow-lg">
              <UserPlus className="h-6 w-6" />
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-[90vw] rounded-lg">
            <DialogHeader>
              <DialogTitle className="font-headline">Add New Athlete</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter name" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="age">Age</Label>
                  <Input id="age" type="number" value={age} onChange={(e) => setAge(e.target.value)} placeholder="Years" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sport">Sport</Label>
                  <Select value={sport} onValueChange={(v) => setSport(v as Sport)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select sport" />
                    </SelectTrigger>
                    <SelectContent>
                      {SPORTS.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="school">School / Village</Label>
                <Input id="school" value={school} onChange={(e) => setSchool(e.target.value)} placeholder="School name" />
              </div>
            </div>
            <DialogFooter>
              <Button className="w-full h-12 text-lg font-headline" onClick={handleAddAthlete} disabled={!name || !age}>
                Register Athlete
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </header>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input 
          className="pl-10 bg-secondary/50 border-none h-12" 
          placeholder="Search name or school..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="space-y-3">
        {filteredAthletes.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            No athletes found.
          </div>
        ) : (
          filteredAthletes.map((athlete) => (
            <Link key={athlete.id} href={`/athletes/${athlete.id}`}>
              <Card className="hover:bg-secondary/20 transition-colors mb-3">
                <CardContent className="p-4 flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-lg">{athlete.name}</h3>
                    <div className="flex gap-2 items-center">
                      <span className="text-xs text-muted-foreground uppercase">{athlete.sport}</span>
                      <span className="text-xs text-muted-foreground">•</span>
                      <span className="text-xs text-muted-foreground">{athlete.school}</span>
                    </div>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </CardContent>
              </Card>
            </Link>
          ))
        )}
      </div>

      <BottomNav />
    </div>
  );
}