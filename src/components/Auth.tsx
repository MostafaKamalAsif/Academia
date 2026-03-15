import React from 'react';
import { Button, Input, Card } from './UI';
import { LogIn, UserPlus, BookOpen } from 'lucide-react';
import { Page } from '../types';

interface AuthProps {
  onNavigate: (page: Page) => void;
  onLogin: () => void;
}

export const LoginPage = ({ onNavigate, onLogin }: AuthProps) => {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-background via-background to-muted/30 p-4 md:p-8">
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 items-center">
        <div className="hidden md:flex flex-col space-y-6">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <BookOpen className="text-primary-foreground" size={24} />
            </div>
            <span className="text-2xl font-bold tracking-tight">Academia</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
            Master your academic journey with precision.
          </h1>
          <p className="text-muted-foreground text-lg">
            Organize semesters, track assignments, and manage notes in one beautiful workspace.
          </p>
          <div className="flex -space-x-2">
            {[1, 2, 3, 4].map((i) => (
              <img
                key={i}
                src={`https://picsum.photos/seed/user${i}/100/100`}
                alt="User"
                className="w-10 h-10 rounded-full border-2 border-background"
                referrerPolicy="no-referrer"
              />
            ))}
            <div className="w-10 h-10 rounded-full bg-muted border-2 border-background flex items-center justify-center text-xs font-medium">
              +2k
            </div>
          </div>
          <p className="text-sm text-muted-foreground">Joined by 2,000+ students this semester.</p>
        </div>

        <div className="w-full max-w-md mx-auto">
          <div className="md:hidden flex flex-col items-center mb-8 space-y-2">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mb-2">
              <BookOpen className="text-primary-foreground" size={28} />
            </div>
            <h1 className="text-3xl font-bold tracking-tight">Academia</h1>
          </div>
          
          <Card className="p-6 md:p-8 shadow-2xl border-border/50">
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-2xl font-semibold tracking-tight">Welcome back</h2>
                <p className="text-sm text-muted-foreground">Enter your credentials to access your planner</p>
              </div>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email</label>
                  <Input type="email" placeholder="name@university.edu" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Password</label>
                  <Input type="password" placeholder="••••••••" />
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="remember" className="rounded border-input" />
                    <label htmlFor="remember" className="text-sm text-muted-foreground">Remember me</label>
                  </div>
                  <button className="text-sm font-medium text-primary hover:underline">Forgot password?</button>
                </div>
                <Button className="w-full" onClick={onLogin}>
                  <LogIn className="mr-2" size={18} />
                  Login
                </Button>
              </div>
              <div className="text-center text-sm">
                <span className="text-muted-foreground">Don't have an account? </span>
                <button 
                  onClick={() => onNavigate('signup')}
                  className="font-medium text-primary hover:underline"
                >
                  Create Account
                </button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export const SignUpPage = ({ onNavigate, onLogin }: AuthProps) => {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-background via-background to-muted/30 p-4 md:p-8">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center mb-8 space-y-2">
          <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mb-2">
            <BookOpen className="text-primary-foreground" size={28} />
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Academia</h1>
        </div>

        <Card className="p-6 md:p-8 shadow-2xl border-border/50">
          <div className="space-y-6">
            <div className="flex flex-col items-center space-y-2 text-center">
              <h2 className="text-2xl font-semibold tracking-tight">Create an account</h2>
              <p className="text-sm text-muted-foreground">Join Academia and start organizing your studies</p>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Full Name</label>
                <Input type="text" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email</label>
                <Input type="email" placeholder="name@university.edu" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Password</label>
                  <Input type="password" placeholder="••••••••" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Confirm</label>
                  <Input type="password" placeholder="••••••••" />
                </div>
              </div>
              <Button className="w-full" onClick={onLogin}>
                <UserPlus className="mr-2" size={18} />
                Create Account
              </Button>
            </div>
            <div className="text-center text-sm">
              <span className="text-muted-foreground">Already have an account? </span>
              <button 
                onClick={() => onNavigate('login')}
                className="font-medium text-primary hover:underline"
              >
                Login
              </button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
