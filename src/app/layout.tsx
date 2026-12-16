import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Patidar Marble Industries | Online Showroom', description: 'Explore premium marble, granite and tiles from Patidar Marble Industries.' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
