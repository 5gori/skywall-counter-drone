import './globals.css';
import { Inter, Orbitron } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const orbitron = Orbitron({ subsets: ['latin'], variable: '--font-orbitron' });

export const metadata = {
  title: 'SKYWALL — Counter-Drone Detection & VIP Airspace Protection',
  description: 'When a KES 30,000 drone can drop contraband or a bomb, airspace becomes the new frontline. Detection-as-a-service for critical sites.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${orbitron.variable}`}>
      <body className="bg-skywall-deep text-white antialiased">{children}</body>
    </html>
  );
}
