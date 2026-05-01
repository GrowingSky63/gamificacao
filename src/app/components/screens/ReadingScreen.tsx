import { useState, useEffect } from 'react';
import { BookOpen, Play, Pause, Check, Clock } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Progress } from '../ui/progress';
import { Slider } from '../ui/slider';

interface ReadingScreenProps {
  onComplete: (minutes: number) => void;
}

export function ReadingScreen({ onComplete }: ReadingScreenProps) {
  const [targetMinutes, setTargetMinutes] = useState(10);
  const [isReading, setIsReading] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;
    if (isReading && !isPaused) {
      interval = setInterval(() => {
        setElapsedSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isReading, isPaused]);

  const handleStart = () => {
    setIsReading(true);
    setElapsedSeconds(0);
  };

  const handlePauseResume = () => {
    setIsPaused(!isPaused);
  };

  const handleComplete = () => {
    const minutesRead = Math.max(1, Math.floor(elapsedSeconds / 60));
    onComplete(minutesRead);
  };

  const elapsedMinutes = Math.floor(elapsedSeconds / 60);
  const elapsedSecondsDisplay = elapsedSeconds % 60;
  const progress = Math.min(100, (elapsedSeconds / (targetMinutes * 60)) * 100);
  const targetReached = elapsedSeconds >= targetMinutes * 60;

  return (
    <div className="flex flex-col gap-6 p-6 max-w-2xl mx-auto">
      <div className="text-center space-y-2 pt-8">
        <div className="flex items-center justify-center gap-2 mb-2">
          <BookOpen className="w-10 h-10 text-purple-600" />
        </div>
        <h1 className="text-3xl text-purple-600">Sessão de Leitura</h1>
        <p className="text-gray-600">
          {isReading
            ? 'Continue lendo para ganhar pontos!'
            : 'Configure sua meta e comece a ler'}
        </p>
      </div>

      {!isReading ? (
        <Card className="p-6 space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="font-medium">Meta de leitura</label>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-gray-500" />
                <span className="text-2xl font-medium text-purple-600">
                  {targetMinutes} min
                </span>
              </div>
            </div>
            <Slider
              value={[targetMinutes]}
              onValueChange={(value) => setTargetMinutes(value[0])}
              min={5}
              max={60}
              step={5}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-gray-500">
              <span>5 min</span>
              <span>60 min</span>
            </div>
          </div>

          <div className="bg-purple-50 rounded-lg p-4 text-center">
            <p className="text-sm text-gray-600">Você vai ganhar</p>
            <p className="text-3xl font-medium text-purple-600">
              {targetMinutes * 10} pontos
            </p>
          </div>

          <Button onClick={handleStart} className="w-full h-12 bg-purple-600 hover:bg-purple-700">
            <Play className="w-5 h-5 mr-2" />
            Começar a Ler
          </Button>
        </Card>
      ) : (
        <div className="space-y-6">
          <Card className="p-8">
            <div className="text-center space-y-6">
              <div className="text-6xl font-medium text-purple-600 tabular-nums">
                {String(elapsedMinutes).padStart(2, '0')}:
                {String(elapsedSecondsDisplay).padStart(2, '0')}
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Progresso</span>
                  <span>Meta: {targetMinutes} min</span>
                </div>
                <Progress value={progress} className="h-3" />
              </div>

              {targetReached && (
                <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4">
                  <div className="flex items-center justify-center gap-2 text-green-700">
                    <Check className="w-5 h-5" />
                    <span className="font-medium">Meta atingida! Parabéns!</span>
                  </div>
                </div>
              )}
            </div>
          </Card>

          <div className="flex gap-3">
            <Button
              onClick={handlePauseResume}
              variant="outline"
              className="flex-1 h-12"
            >
              {isPaused ? (
                <>
                  <Play className="w-5 h-5 mr-2" />
                  Retomar
                </>
              ) : (
                <>
                  <Pause className="w-5 h-5 mr-2" />
                  Pausar
                </>
              )}
            </Button>

            <Button
              onClick={handleComplete}
              className="flex-1 h-12 bg-green-600 hover:bg-green-700"
              disabled={elapsedSeconds < 60}
            >
              <Check className="w-5 h-5 mr-2" />
              Concluir
            </Button>
          </div>

          <p className="text-center text-sm text-gray-500">
            Você está ganhando <span className="font-medium text-purple-600">10 pontos</span> por minuto
          </p>
        </div>
      )}
    </div>
  );
}
