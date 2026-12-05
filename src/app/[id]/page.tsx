import RoomPageClient from '@/components/RoomPageClient';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';

const ROOM_ID_PATTERN = /^[a-zA-Z0-9_-]{1,64}$/;

export const metadata: Metadata = {
  title: 'LiveCodeShare - Live Room',
  description: 'Collaborate in real-time with others in this code room.',
  openGraph: {
    title: 'LiveCodeShare Room',
    description: 'Join a live coding session and collaborate instantly.',
    url: 'https://livecodeshare.vercel.app',
    type: 'website',
    images: ['/og-image.png'],
  },
};

export default async function RoomPage(props: { params: Promise<{ id: string }> }) {
  const { id } = await props.params;
  if (!ROOM_ID_PATTERN.test(id)) {
    notFound();
  }
  return <RoomPageClient roomId={id} />;
}
