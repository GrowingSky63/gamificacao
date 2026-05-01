import { useState } from 'react';
import { Home, BookOpen, LayoutDashboard, Gift } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useDiavazo } from './hooks/useDiavazo';
import { HomeScreen } from './components/screens/HomeScreen';
import { ReadingScreen } from './components/screens/ReadingScreen';
import { DashboardScreen } from './components/screens/DashboardScreen';
import { RewardsScreen } from './components/screens/RewardsScreen';
import { Button } from './components/ui/button';

type Screen = 'home' | 'reading' | 'dashboard' | 'rewards';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const diavazo = useDiavazo();

  const handleCompleteReading = (minutes: number) => {
    const pointsEarned = diavazo.addReadingSession(minutes);

    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });

    setTimeout(() => {
      setCurrentScreen('dashboard');
    }, 1500);
  };

  const handleClaimReward = (rewardId: string) => {
    diavazo.claimReward(rewardId);

    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.5 },
      colors: ['#9333ea', '#fbbf24', '#f43f5e'],
    });
  };

  return (
    <div className="h-screen flex flex-col bg-gradient-to-b from-purple-50 to-white">
      <div className="flex-1 overflow-auto">
        {currentScreen === 'home' && (
          <HomeScreen
            onStartReading={() => setCurrentScreen('reading')}
            points={diavazo.points}
            streak={diavazo.streak}
          />
        )}

        {currentScreen === 'reading' && (
          <ReadingScreen onComplete={handleCompleteReading} />
        )}

        {currentScreen === 'dashboard' && (
          <DashboardScreen
            points={diavazo.points}
            streak={diavazo.streak}
            booksRead={diavazo.booksRead}
            sessions={diavazo.sessions}
          />
        )}

        {currentScreen === 'rewards' && (
          <RewardsScreen
            points={diavazo.points}
            rewards={diavazo.rewards}
            onClaimReward={handleClaimReward}
          />
        )}
      </div>

      <nav className="border-t bg-white/80 backdrop-blur-sm">
        <div className="flex items-center justify-around max-w-2xl mx-auto">
          <Button
            variant="ghost"
            className={`flex-1 flex flex-col items-center gap-1 py-3 rounded-none ${
              currentScreen === 'home' ? 'text-purple-600' : 'text-gray-600'
            }`}
            onClick={() => setCurrentScreen('home')}
          >
            <Home className="w-6 h-6" />
            <span className="text-xs">Início</span>
          </Button>

          <Button
            variant="ghost"
            className={`flex-1 flex flex-col items-center gap-1 py-3 rounded-none ${
              currentScreen === 'reading' ? 'text-purple-600' : 'text-gray-600'
            }`}
            onClick={() => setCurrentScreen('reading')}
          >
            <BookOpen className="w-6 h-6" />
            <span className="text-xs">Ler</span>
          </Button>

          <Button
            variant="ghost"
            className={`flex-1 flex flex-col items-center gap-1 py-3 rounded-none ${
              currentScreen === 'dashboard' ? 'text-purple-600' : 'text-gray-600'
            }`}
            onClick={() => setCurrentScreen('dashboard')}
          >
            <LayoutDashboard className="w-6 h-6" />
            <span className="text-xs">Painel</span>
          </Button>

          <Button
            variant="ghost"
            className={`flex-1 flex flex-col items-center gap-1 py-3 rounded-none ${
              currentScreen === 'rewards' ? 'text-purple-600' : 'text-gray-600'
            }`}
            onClick={() => setCurrentScreen('rewards')}
          >
            <Gift className="w-6 h-6" />
            <span className="text-xs">Recompensas</span>
          </Button>
        </div>
      </nav>
    </div>
  );
}