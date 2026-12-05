'use client';

import { Header } from '@/components/Header';
import { AppLayout } from '@/components/layout/AppLayout';
import { Footer } from '@/components/Footer';
import { motion } from 'framer-motion';
import { Code, Share2, Users, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import AnimatedBackground from '@/components/AnimatedBackground';
import { getHowToSchema } from '@/lib/metaData';

const steps = [
  {
    id: 1,
    title: 'Create a Room',
    description:
      'Click "Create a New Room" from the homepage to start a collaborative coding session instantly—no account required.',
    icon: <Code className="w-6 h-6 text-primary" aria-hidden="true" />,
    cta: 'Create a Room',
  },
  {
    id: 2,
    title: 'Invite Collaborators',
    description:
      'Copy the unique room URL using the Share button in the header and send it to teammates, candidates, or students.',
    icon: <Share2 className="w-6 h-6 text-primary" aria-hidden="true" />,
    cta: 'Try Sharing',
  },
  {
    id: 3,
    title: 'Collaborate & Run Live',
    description:
      'Edit together with Monaco syntax highlighting, switch between 15 runnable languages, and inspect live execution output.',
    icon: <Users className="w-6 h-6 text-primary" aria-hidden="true" />,
    cta: 'Launch Editor',
  },
];

export default function HelpClient() {
  const router = useRouter();

  const handleNavigateToHome = () => {
    router.push('/');
  };

  return (
    <AppLayout>
      <div className="flex flex-col min-h-screen">
        <Header userCount={0} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(getHowToSchema()),
          }}
        />
        <AnimatedBackground title="Help" subtitle="Your guide to using LiveCodeShare" headingLevel="h1" />
        <div className="flex-1 bg-background pb-16">
          <div className="container mx-auto px-4 py-12 md:py-16 max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center space-y-3 mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-foreground">
                How to Use LiveCodeShare
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Master collaborative coding with our simple three-step workflow.
              </p>
            </motion.div>

            <div className="space-y-8">
              {steps.map((step, index) => {
                const isEven = index % 2 === 0;
                return (
                  <motion.div
                    key={step.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: index * 0.1 }}
                    className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch"
                  >
                    <Card
                      className={`md:col-span-8 bg-card text-card-foreground border border-border rounded-2xl shadow-sm ${
                        isEven ? 'md:order-1' : 'md:order-2'
                      }`}
                    >
                      <CardContent className="p-6 md:p-8 flex flex-col justify-between h-full gap-6">
                        <div className="space-y-4">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                              {step.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-foreground">{step.title}</h3>
                          </div>
                          <p className="text-base text-muted-foreground leading-relaxed">
                            {step.description}
                          </p>
                        </div>
                        <div>
                          <Button
                            onClick={handleNavigateToHome}
                            className="gap-2 font-semibold"
                          >
                            {step.cta}
                            <ArrowRight size={16} aria-hidden="true" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>

                    <div
                      className={`md:col-span-4 rounded-2xl bg-muted border border-border flex flex-col items-center justify-center p-8 min-h-[160px] ${
                        isEven ? 'md:order-2' : 'md:order-1'
                      }`}
                    >
                      <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">
                        Step
                      </span>
                      <span className="text-6xl font-extrabold text-primary tabular-nums">
                        0{step.id}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </AppLayout>
  );
}
