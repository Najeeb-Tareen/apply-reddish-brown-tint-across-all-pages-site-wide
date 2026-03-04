import { Outlet } from '@tanstack/react-router';
import Header from './Header';
import Footer from './Footer';
import AnimatedBackground from './AnimatedBackground';
import GlobalBackground from './GlobalBackground';

export default function Layout() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Global warm reddish-brown background - bottom layer, always visible */}
      <GlobalBackground />
      
      {/* Animated particles - middle layer */}
      <AnimatedBackground />
      
      {/* Content - top layer with transparent background to show tint */}
      <div className="relative z-10">
        <Header />
        <main>
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}
