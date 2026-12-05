'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'Is LiveCodeShare free to use?',
    answer:
      'Yes, LiveCodeShare is completely free for all users. You can create unlimited rooms and collaborate with as many people as you want without any cost.',
  },
  {
    question: 'Do I need to sign up to use LiveCodeShare?',
    answer:
      'No, you do not need to create an account. Simply click "Create a New Room" to get started instantly.',
  },
  {
    question: 'How many people can collaborate in a single room?',
    answer:
      'While there is no strict hard limit, we recommend keeping rooms to under 10 active participants for the best performance during real-time typing.',
  },
  {
    question: 'What programming languages are supported?',
    answer:
      'LiveCodeShare runs code in 15 languages (JavaScript, TypeScript, Python, Java, C++, C, C#, Go, Rust, PHP, Ruby, Swift, Kotlin, Scala, R) and provides Monaco syntax highlighting for 50+ languages.',
  },
  {
    question: 'Is my code saved?',
    answer:
      'LiveCodeShare is designed for real-time collaboration. Code stays in active room memory during your session and is cleaned up after rooms become empty. Download or copy your snippet before closing.',
  },
  {
    question: 'Can I use LiveCodeShare on mobile devices?',
    answer:
      'Yes! LiveCodeShare is responsive and works across desktop, tablet, and mobile browsers.',
  },
];

export function FAQSection() {
  return (
    <section className="py-16 md:py-24 bg-muted/40 border-b border-border/60">
      <div className="container px-4 md:px-6 mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to know about LiveCodeShare.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <Accordion type="single" collapsible className="w-full space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`item-${index}`}
                className="bg-card text-card-foreground border border-border rounded-xl px-6 shadow-xs"
              >
                <AccordionTrigger className="text-left text-base sm:text-lg font-semibold text-foreground py-5 hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
