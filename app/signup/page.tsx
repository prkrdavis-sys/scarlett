'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signUp } from '@/lib/auth';
import Button from '@/components/Button';

export default function SignupPage() {
  const router = useRouter();
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    if (password.length < 6) {
      setError('password needs to be at least 6 characters');
      setIsLoading(false);
      return;
    }

    try {
      const { error } = await signUp(email, password, displayName);
      
      if (error) {
        setError(error.message);
      } else {
        setSuccess(true);
        // Auto-redirect after showing success message
        setTimeout(() => {
          router.push('/chat');
        }, 2000);
      }
    } catch {
      setError('something went wrong. try again?');
    } finally {
      setIsLoading(false);
    }
  };

  if (success) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center px-6">
        <div className="w-full max-w-md text-center">
          <div className="w-20 h-20 rounded-full bg-primary mx-auto mb-6 flex items-center justify-center text-4xl animate-pulse-soft">
            💖
          </div>
          <h2 className="text-2xl font-bold mb-4">you&apos;re in!</h2>
          <p className="text-foreground/60">
            taking you to scarlett now...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        {/* Logo */}
        <Link href="/" className="block text-center mb-8">
          <h1 className="text-3xl font-bold text-primary">scarlett</h1>
        </Link>

        {/* Card */}
        <div className="bg-white rounded-3xl p-8 border border-border shadow-lg shadow-primary/5">
          <h2 className="text-2xl font-bold text-center mb-2">hey bestie! 👋</h2>
          <p className="text-foreground/60 text-center mb-8">
            let&apos;s get you set up in like 10 seconds
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2">
                what should i call you?
              </label>
              <input
                type="text"
                id="name"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                placeholder="your name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                email
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                placeholder="you@example.com"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium mb-2">
                password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                placeholder="at least 6 characters"
                required
              />
            </div>

            {error && (
              <div className="bg-accent/10 text-accent px-4 py-3 rounded-xl text-sm">
                {error}
              </div>
            )}

            <Button type="submit" isLoading={isLoading} className="w-full">
              let&apos;s go!
            </Button>
          </form>

          <p className="text-center text-sm text-foreground/60 mt-6">
            already have an account?{' '}
            <Link href="/login" className="text-primary font-medium hover:underline">
              log in
            </Link>
          </p>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-foreground/40 mt-8">
          by signing up, you agree to our terms and privacy policy
        </p>
      </div>
    </main>
  );
}

