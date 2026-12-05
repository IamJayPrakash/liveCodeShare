'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Header } from '@/components/Header';
import { AppLayout } from '@/components/layout/AppLayout';
import { Footer } from '@/components/Footer';
import AnimatedBackground from '@/components/AnimatedBackground';

export default function PrivacyPolicyClient() {
    return (
        <AppLayout>
            <Header userCount={0} />
            <AnimatedBackground title="Privacy Policy" subtitle="Your privacy matters to us" headingLevel="h1"><div /></AnimatedBackground>
            <div className="flex-1 bg-background">
                <div className="container mx-auto px-4 py-12 md:py-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="mx-auto max-w-3xl space-y-6 rounded-2xl bg-card text-card-foreground border border-border p-6 md:p-10 shadow-sm"
                    >
                        <div className="text-center space-y-3">
                            {/* <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Privacy Policy</h1> */}
                        </div>
                        <p>
                            Welcome to <strong>LiveCodeShare</strong>. Your privacy is important to us. This
                            Privacy Policy explains how we collect, use, and protect your personal information
                            when you use our platform.
                        </p>
                        <div className="prose dark:prose-invert mx-auto max-w-3xl flex flex-col gap-4">
                            <h2 className="text-2xl font-bold flex items-center gap-2">
                                1. Information We Collect
                            </h2>
                            <p>We may collect the following types of information:</p>
                            <ul className="list-disc pl-5 md:pl-8">
                                <li>
                                    <strong>Personal Information:</strong> Name, email address, and other details
                                    you provide when signing up or contacting us.
                                </li>
                                <li>
                                    <strong>Usage Data:</strong> Information on how you use the platform, including
                                    IP address, browser type, and device information.
                                </li>
                                <li>
                                    <strong>Session Data:</strong> Code snippets, room interactions, and other data
                                    shared during collaborative sessions.
                                </li>
                            </ul>

                            <h2 className="text-2xl font-bold flex items-center gap-2">
                                2. How We Use Your Information
                            </h2>
                            <p>We use the collected data to:</p>
                            <ul className="list-disc pl-5 md:pl-8">
                                <li>Provide and improve the LiveCodeShare experience.</li>
                                <li>Communicate with users (e.g., for support or updates).</li>
                                <li>Maintain platform security and monitor usage patterns.</li>
                            </ul>

                            <h2 className="text-2xl font-bold flex items-center gap-2">
                                3. Cookies & Tracking Technologies
                            </h2>
                            <p>We may use cookies or similar technologies to:</p>
                            <ul className="list-disc pl-5 md:pl-8">
                                <li>Keep you logged in.</li>
                                <li>Track usage metrics to improve performance.</li>
                                <li>Remember preferences for a personalized experience.</li>
                            </ul>
                            <p>You can control cookies through your browser settings.</p>

                            <h2 className="text-2xl font-bold flex items-center gap-2">
                                4. Third-Party Services
                            </h2>
                            <p>
                                We may use trusted third-party services for authentication, analytics, or storage
                                (e.g., Firebase, Google Analytics). These services may collect data according to
                                their own privacy policies.
                            </p>

                            <h2 className="text-2xl font-bold flex items-center gap-2">
                                5. Google AdSense & Third-Party Cookies
                            </h2>
                            <p>
                                Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s
                                prior visits to this website or other websites. Google&apos;s use of advertising cookies
                                enables it and its partners to serve ads to your users based on their visit to your
                                sites and/or other sites on the Internet.
                            </p>
                            <p>
                                Users may opt out of personalized advertising by visiting
                                <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="ml-1 text-primary hover:underline">
                                    Google Ads Settings
                                </a>.
                                Alternatively, you can opt out of a third-party vendor&apos;s use of cookies for
                                personalized advertising by visiting
                                <a href="http://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="ml-1 text-primary hover:underline">
                                    aboutads.info
                                </a>.
                            </p>

                            <h2 className="text-2xl font-bold flex items-center gap-2">6. Data Security</h2>
                            <p>
                                We implement appropriate technical and organizational measures to safeguard your
                                information. However, no system is 100% secure, and we cannot guarantee absolute
                                protection.
                            </p>
                            <h2 className="text-2xl font-bold flex items-center gap-2">7. Your Rights</h2>
                            <p>You have the right to:</p>
                            <ul className="list-disc pl-5 md:pl-8">
                                <li>Access or update your personal information.</li>
                                <li>Withdraw consent for data processing.</li>
                                <li>
                                    To exercise any of these rights, please contact us at: livecodeshare@gmail.com.
                                </li>
                            </ul>
                            <h2 className="text-2xl font-bold flex items-center gap-2">
                                8. Changes to This Policy
                            </h2>
                            <p>
                                We may update this Privacy Policy from time to time. When we do, we will update
                                the &quot;Effective Date&quot; at the top of the page.
                            </p>
                            <h2 className="text-2xl font-bold flex items-center gap-2">9. Contact Us</h2>
                            <p>
                                If you have any questions or concerns about this Privacy Policy, please reach out
                                to us at:
                            </p>
                            <p className="flex flex-col gap-1">
                                <span>Email: livecodeshare@gmail.com</span>
                                <span>Website: https://livecodeshare.vercel.app/</span>
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>

            <Footer />
        </AppLayout>
    );
}
