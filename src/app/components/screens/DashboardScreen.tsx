import { Trophy, Flame, BookOpen, Calendar, Clock, TrendingUp } from 'lucide-react';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { ReadingSession } from '../../hooks/useDiavazo';

interface DashboardScreenProps {
  points: number;
  streak: number;
  booksRead: number;
  sessions: ReadingSession[];
}

export function DashboardScreen({ points, streak, booksRead, sessions }: DashboardScreenProps) {
  const totalMinutes = sessions.reduce((sum, session) => sum + session.minutes, 0);
  const totalHours = Math.floor(totalMinutes / 60);
  const averageMinutes = sessions.length > 0 ? Math.round(totalMinutes / sessions.length) : 0;

  const thisWeekSessions = sessions.filter((session) => {
    const sessionDate = new Date(session.date);
    const today = new Date();
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    return sessionDate >= weekAgo;
  });

  const weeklyGoal = 5;
  const weeklyProgress = Math.min(100, (thisWeekSessions.length / weeklyGoal) * 100);

  return (
    <div className="flex flex-col gap-6 p-6 max-w-2xl mx-auto">
      <div className="text-center space-y-2 pt-8">
        <h1 className="text-3xl text-purple-600">Meu Painel</h1>
        <p className="text-gray-600">Acompanhe seu progresso de leitura</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card className="p-4 bg-gradient-to-br from-yellow-50 to-orange-50 border-orange-200">
          <div className="flex items-center gap-3">
            <Trophy className="w-8 h-8 text-orange-600" />
            <div>
              <div className="text-2xl font-medium">{points}</div>
              <div className="text-sm text-gray-600">Pontos Totais</div>
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-red-50 to-pink-50 border-pink-200">
          <div className="flex items-center gap-3">
            <Flame className="w-8 h-8 text-red-600" />
            <div>
              <div className="text-2xl font-medium">{streak}</div>
              <div className="text-sm text-gray-600">Dias Seguidos</div>
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
          <div className="flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-blue-600" />
            <div>
              <div className="text-2xl font-medium">{booksRead}</div>
              <div className="text-sm text-gray-600">Livros Lidos</div>
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
          <div className="flex items-center gap-3">
            <Clock className="w-8 h-8 text-purple-600" />
            <div>
              <div className="text-2xl font-medium">{totalHours}h</div>
              <div className="text-sm text-gray-600">Tempo Total</div>
            </div>
          </div>
        </Card>
      </div>

      <Card className="p-6">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-purple-600" />
              <h3 className="font-medium">Meta Semanal</h3>
            </div>
            <Badge variant="secondary">
              {thisWeekSessions.length}/{weeklyGoal} dias
            </Badge>
          </div>
          <Progress value={weeklyProgress} className="h-3" />
          <p className="text-sm text-gray-600">
            Leia em {weeklyGoal} dias diferentes esta semana para completar sua meta!
          </p>
        </div>
      </Card>

      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-purple-600" />
          <h3 className="font-medium">Estatísticas</h3>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="text-2xl font-medium text-purple-600">{sessions.length}</div>
            <div className="text-sm text-gray-600">Sessões</div>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="text-2xl font-medium text-purple-600">{averageMinutes}</div>
            <div className="text-sm text-gray-600">Min/Sessão</div>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="font-medium mb-4">Sessões Recentes</h3>
        {sessions.length === 0 ? (
          <p className="text-center text-gray-500 py-4">Nenhuma sessão ainda. Comece a ler!</p>
        ) : (
          <div className="space-y-3">
            {sessions.slice(0, 5).map((session) => (
              <div
                key={session.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <BookOpen className="w-5 h-5 text-purple-600" />
                  <div>
                    <div className="font-medium">{session.minutes} minutos</div>
                    <div className="text-sm text-gray-600">
                      {new Date(session.date).toLocaleDateString('pt-BR')}
                    </div>
                  </div>
                </div>
                <Badge variant="secondary">+{session.points} pts</Badge>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
