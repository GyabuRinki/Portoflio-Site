/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {AboutSection} from './components/AboutSection';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {WorksSection} from './components/WorksSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#06060A] text-[#EDEEF7]">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <WorksSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
