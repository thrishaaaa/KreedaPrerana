"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Trophy, LogIn, Loader2 } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Mock login for coach
    setTimeout(() => {
      setLoading(false);
      router.push("/");
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <Card className="w-full max-w-sm border-none shadow-2xl bg-secondary/20">
        <CardHeader className="text-center space-y-2">
          <div className="mx-auto bg-primary w-12 h-12 rounded-full flex items-center justify-center mb-2">
            <Trophy className="text-primary-foreground h-6 w-6" />
          </div>
          <CardTitle className="text-2xl font-headline font-bold">Coach Portal</CardTitle>
          <CardDescription>Enter credentials to access athlete data</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="coach@kreeda.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input 
                id="password" 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <Button type="submit" className="w-full h-12 font-headline text-lg gap-2" disabled={loading}>
              {loading ? <Loader2 className="animate-spin" /> : <LogIn className="h-5 w-5" />}
              {loading ? "AUTHENTICATING..." : "SIGN IN"}
            </Button>
          </form>
          <p className="text-[10px] text-center mt-6 text-muted-foreground uppercase tracking-widest">
            KreedaPrerana Rural Talent Tracker
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
