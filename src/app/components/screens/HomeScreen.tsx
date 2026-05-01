import { BookOpen, Sparkles, Trophy, Flame } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';

interface HomeScreenProps {
  onStartReading: () => void;
  points: number;
  streak: number;
}

export function HomeScreen({ onStartReading, points, streak }: HomeScreenProps) {
  return (
    <div className="flex flex-col gap-6 p-6 max-w-2xl mx-auto">
      <div className="text-center space-y-2 pt-8">
        <div className="flex items-center justify-center gap-2 mb-4">
          <BookOpen className="w-12 h-12 text-purple-600" />
          <h1 className="text-4xl text-purple-600">Diavazo Go</h1>
        </div>
        <p className="text-lg text-gray-600">
          Conquiste pontos lendo diariamente e desbloqueie medalhas incríveis!
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-6">
        <Card className="p-4 flex flex-col items-center gap-2 bg-gradient-to-br from-yellow-50 to-orange-50 border-orange-200">
          <Trophy className="w-8 h-8 text-orange-600" />
          <div className="text-2xl">{points}</div>
          <div className="text-sm text-gray-600">Pontos</div>
        </Card>

        <Card className="p-4 flex flex-col items-center gap-2 bg-gradient-to-br from-red-50 to-pink-50 border-pink-200">
          <Flame className="w-8 h-8 text-red-600" />
          <div className="text-2xl">{streak}</div>
          <div className="text-sm text-gray-600">Dias seguidos</div>
        </Card>
      </div>

      <Card className="p-6 bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-600" />
            <h3 className="font-medium">Missão de Hoje</h3>
          </div>
          <p className="text-gray-600">Leia por pelo menos 10 minutos para ganhar pontos e manter sua sequência!</p>
        </div>
      </Card>

      <Button
        onClick={onStartReading}
        className="w-full h-14 text-lg bg-purple-600 hover:bg-purple-700"
      >
        <BookOpen className="w-5 h-5 mr-2" />
        Começar Sessão de Leitura
      </Button>

      <div className="grid grid-cols-3 gap-2 text-center text-sm text-gray-500 mt-4">
        <div>
          <div className="font-medium text-gray-700">📚</div>
          <div>Ler diariamente</div>
        </div>
        <div>
          <div className="font-medium text-gray-700">⭐</div>
          <div>Ganhar pontos</div>
        </div>
        <div>
          <div className="font-medium text-gray-700">🏆</div>
          <div>Desbloquear</div>
        </div>
      </div>
    </div>
  );
}
