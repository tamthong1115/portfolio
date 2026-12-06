import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LenisProvider } from './context/LenisContext';
import { WorkspaceProvider } from './context/WorkspaceContext';
import { useWorkspace } from './hooks/useWorkspace';
import Scene from './components/canvas/Scene';
import Loader from './components/ui/Loader';
import WorkspaceHUD from './components/ui/WorkspaceHUD';
import RetroTerminalModal from './components/terminal/RetroTerminalModal';
import MinecraftChestGUI from './components/minecraft/MinecraftChestGUI';
import MinecraftBookGUI from './components/minecraft/MinecraftBookGUI';
import MinecraftFurnaceGUI from './components/minecraft/MinecraftFurnaceGUI';
import MinecraftQuestGUI from './components/minecraft/MinecraftQuestGUI';
import MinecraftSignGUI from './components/minecraft/MinecraftSignGUI';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Contact from './sections/Contact';

function AppContent() {
  const { sceneMode } = useWorkspace();
  const isMinecraftMode = sceneMode === 'minecraft';

  const handleLoaderComplete = () => {
    ScrollTrigger.refresh();
  };

  return (
    <>
      <Loader onLoaded={handleLoaderComplete} />
      <Scene />

      <Header />

      {/* Classic desk scrolling sections: rendered only when explicitly switched to desk mode */}
      {!isMinecraftMode ? (
        <>
          <main id="main-content" className="relative z-10 flex flex-col pointer-events-none">
            <Hero />
            <About />
            <Projects />
            <Contact />
          </main>
          <Footer />
        </>
      ) : (
        /* In Minecraft mode: 3D scene is full screen and unblocked! Hidden main for accessibility skip link */
        <main id="main-content" tabIndex="-1" className="sr-only">
          Truong Tam Thong - Fullstack Engineer Portfolio in Minecraft 3D
        </main>
      )}

      {/* Workspace HUD (Player Status & 9-Slot Hotbar) */}
      <WorkspaceHUD />

      {/* Minecraft In-Game Modals */}
      <MinecraftChestGUI />
      <MinecraftBookGUI />
      <MinecraftFurnaceGUI />
      <MinecraftQuestGUI />
      <MinecraftSignGUI />

      {/* Retro CLI Terminal */}
      <RetroTerminalModal />
    </>
  );
}

export function App() {
  return (
    <LenisProvider>
      <WorkspaceProvider>
        <AppContent />
      </WorkspaceProvider>
    </LenisProvider>
  );
}

export default App;
