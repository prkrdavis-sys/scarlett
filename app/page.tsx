'use client';

import Link from 'next/link';
import Navbar from '@/components/Navbar';
import FeatureCard from '@/components/FeatureCard';
import DemoPreview from '@/components/DemoPreview';

export default function Home() {
  const features = [
    {
      icon: '💖',
      title: 'self-esteem boost',
      description: 'when your inner critic is being extra loud, scarlett helps you find your confidence and remind you that you\'re literally amazing.',
    },
    {
      icon: '🧘',
      title: 'anxiety relief',
      description: 'racing thoughts at 2am? scarlett\'s here to help you breathe, ground yourself, and actually get some sleep.',
    },
    {
      icon: '💬',
      title: 'relationship advice',
      description: 'whether it\'s friend drama, family stuff, or situationships, scarlett helps you navigate the messy parts of connection.',
    },
    {
      icon: '📓',
      title: 'mood journaling',
      description: 'track your feels over time and spot patterns. scarlett remembers so you can see how far you\'ve come.',
    },
  ];

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 opacity-0 animate-fade-in-up">
            it&apos;s not therapy.
            <br />
            <span className="text-primary">it&apos;s just scarlett.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-foreground/70 mb-10 max-w-2xl opacity-0 animate-fade-in-up delay-200">
            your wise, witty ai built to help you explore your thoughts, emotions, and behaviors.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 opacity-0 animate-fade-in-up delay-300">
            <Link href="/signup" className="btn-primary text-lg px-8 py-4 text-center">
              start yapping — it&apos;s free
            </Link>
          </div>
          
          <p className="text-primary mt-6 text-sm font-medium opacity-0 animate-fade-in-up delay-400">
            loved by 100,000+ cool people
          </p>
        </div>
      </section>

      {/* Demo Preview Section */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <DemoPreview />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-muted">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              what can scarlett help with?
            </h2>
            <p className="text-foreground/60 text-lg max-w-xl mx-auto">
              she&apos;s like having a bestie who&apos;s also lowkey a life coach. here for all the feels.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                delay={index * 100}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            how it works
          </h2>
          <p className="text-foreground/60 text-lg mb-16 max-w-xl mx-auto">
            no apps to download, no awkward waiting rooms. just vibes.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-primary">
                1
              </div>
              <h3 className="font-bold text-lg mb-2">sign up (takes 10 sec)</h3>
              <p className="text-foreground/60">just an email and you&apos;re in</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-primary">
                2
              </div>
              <h3 className="font-bold text-lg mb-2">start chatting</h3>
              <p className="text-foreground/60">tell scarlett what&apos;s on your mind</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-primary">
                3
              </div>
              <h3 className="font-bold text-lg mb-2">feel better</h3>
              <p className="text-foreground/60">get support whenever you need it</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-primary/10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            ready to feel heard?
          </h2>
          <p className="text-foreground/70 text-lg mb-10">
            scarlett&apos;s waiting to chat. no judgment, just support.
          </p>
          <Link href="/signup" className="btn-primary text-lg px-10 py-4 inline-block">
            start your journey
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-foreground font-bold text-lg">scarlett</p>
          <p className="text-foreground/50 text-sm">
            not a replacement for professional therapy. if you&apos;re in crisis, please reach out to a mental health professional.
          </p>
          <div className="flex gap-6 text-sm text-foreground/60">
            <Link href="#" className="hover:text-primary transition-colors">privacy</Link>
            <Link href="#" className="hover:text-primary transition-colors">terms</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
