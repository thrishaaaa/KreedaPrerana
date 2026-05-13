"use client";

import { useEffect, useState, useMemo, use } from "react";
import { db, Athlete, Trial, CoachNote } from "@/app/lib/db";
import { BottomNav } from "@/components/BottomNav";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Calendar, MapPin, Award, FileText, Plus, StickyNote, Download, ArrowLeft } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";

export default function AthleteDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const id = resolvedParams.id;
  const { toast } = useToast();
  const [athlete, setAthlete] = useState<Athlete | null>(null);
  const [trials, setTrials] = useState<Trial[]>([]);
  const [notes, setNotes] = useState<CoachNote[]>([]);
  const [newNote, setNewNote] = useState("");
  const [isReportOpen, setIsReportOpen] = useState(false);

  useEffect(() => {
    const athletes = db.getAthletes();
    const found = athletes.find(a => a.id === id);
    if (found) {
      setAthlete(found);
      setTrials(db.getTrials(found.id));
      setNotes(db.getNotes(found.id));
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
    if (trials.some(t => t.type === 'Bowling Speed' && t.value > 120)) earned.push({ name: "Speedster", description: "Bowl > 120km/h" });
    if (trials.some(t => t.type === 'Batting Score' && t.value > 50)) earned.push({ name: "Half-Centurion", description: "Batting > 50 runs" });
    if (trials.length >= 10) earned.push({ name: "Dedicated Athlete", description: "10+ trials recorded" });
    return earned;
  }, [trials]);

  const handleAddNote = () => {
    if (!newNote.trim()) return;
    const note: CoachNote = {
      id: Math.random().toString(36).substring(7),
      athleteId: athlete!.id,
      note: newNote,
      date: new Date().toISOString(),
    };
    db.saveNote(note);
    setNotes([...notes, note]);
    setNewNote("");
    toast({ title: "Note saved", description: "Your private observation has been added." });
  };

  const handlePrintReport = () => {
    window.print();
  };

  if (!athlete) return <div className="p-8 text-center">Athlete not found</div>;

  return (
    <div className="pb-24">
      {/* Detail View Header */}
      <div className="bg-primary pt-12 pb-8 px-6 rounded-b-[2rem] print:rounded-none">
        <Link href="/athletes" className="print:hidden">
          <Button variant="ghost" size="icon" className="mb-4 -ml-2 text-white">
            <ArrowLeft className="h-6 w-6" />
          </Button>
        </Link>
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
        {/* Quick Actions */}
        <div className="flex gap-2 print:hidden">
          <Dialog open={isReportOpen} onOpenChange={setIsReportOpen}>
            <DialogTrigger asChild>
              <Button className="flex-1 gap-2 h-12 font-headline">
                <FileText className="h-4 w-4" /> REPORT CARD
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-[95vw] h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Athlete Performance Summary</DialogTitle>
              </DialogHeader>
              <div id="report-card" className="p-6 bg-white text-black space-y-6 rounded-lg border-2 border-black">
                <div className="text-center space-y-1 border-b pb-4">
                  <h2 className="text-2xl font-bold uppercase tracking-tighter">KREEDAPRERANA REPORT CARD</h2>
                  <p className="text-sm font-medium">Official Talent Scouting Document</p>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-bold uppercase text-[10px] text-gray-500">Athlete Name</p>
                    <p className="font-bold text-lg">{athlete.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold uppercase text-[10px] text-gray-500">Sport / Category</p>
                    <p className="font-bold text-lg">{athlete.sport}</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="font-bold border-b text-xs uppercase">Recent Metrics</h3>
                  {trials.slice(-3).map(t => (
                    <div key={t.id} className="flex justify-between text-sm py-1">
                      <span>{t.type} ({new Date(t.date).toLocaleDateString()})</span>
                      <span className="font-bold">{t.value}{t.unit}</span>
                    </div>
                  ))}
                </div>
                <div className="space-y-2">
                  <h3 className="font-bold border-b text-xs uppercase">Achievements</h3>
                  <div className="flex flex-wrap gap-2">
                    {badges.map((b, i) => (
                      <span key={i} className="text-[10px] font-bold bg-gray-100 px-2 py-1 rounded">✓ {b.name}</span>
                    ))}
                  </div>
                </div>
                <div className="pt-8 text-center text-[10px] text-gray-400 border-t">
                  Generated on {new Date().toLocaleDateString()} via KreedaPrerana App
                </div>
              </div>
              <DialogFooter>
                <Button onClick={handlePrintReport} className="w-full gap-2">
                  <Download className="h-4 w-4" /> PRINT / DOWNLOAD PDF
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Link href={`/batch-entry?sport=${athlete.sport}`} className="flex-1 print:hidden">
            <Button variant="outline" className="w-full gap-2 h-12 font-headline">
              <Plus className="h-4 w-4" /> BATCH ENTRY
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Card>
            <CardContent className="p-4 flex flex-col items-center">
              <span className="text-[10px] uppercase text-muted-foreground font-bold">Best Performance</span>
              <span className="text-xl font-headline font-bold text-primary">
                {trials.length > 0 ? Math.max(...trials.map(t => t.value)) : '--'}
              </span>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 flex flex-col items-center">
              <span className="text-[10px] uppercase text-muted-foreground font-bold">Trials Count</span>
              <span className="text-xl font-headline font-bold text-accent">
                {trials.length}
              </span>
            </CardContent>
          </Card>
        </div>

        {/* Coach Notes Section */}
        <section className="space-y-4 print:hidden">
          <h2 className="text-lg font-headline font-bold flex items-center gap-2 px-1">
            <StickyNote className="h-5 w-5 text-yellow-500" /> Private Coach Notes
          </h2>
          <Card className="bg-yellow-500/5 border-yellow-500/20">
            <CardContent className="p-4 space-y-4">
              <div className="space-y-2">
                {notes.length === 0 ? (
                  <p className="text-xs text-muted-foreground italic">No notes added yet for this athlete.</p>
                ) : (
                  notes.map((note) => (
                    <div key={note.id} className="text-sm bg-background p-3 rounded border-l-4 border-yellow-500">
                      <p className="text-xs text-muted-foreground mb-1 font-bold">{new Date(note.date).toLocaleDateString()}</p>
                      <p>{note.note}</p>
                    </div>
                  ))
                )}
              </div>
              <div className="flex gap-2">
                <Textarea 
                  placeholder="Add a private observation..." 
                  className="bg-background text-sm min-h-[60px]"
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                />
                <Button size="icon" onClick={handleAddNote} disabled={!newNote.trim()}>
                  <Plus className="h-5 w-5" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>

        <Card className="print:hidden">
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

        <section className="space-y-4 print:hidden">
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
          </Card>
        </section>
      </div>

      <BottomNav />
    </div>
  );
}
