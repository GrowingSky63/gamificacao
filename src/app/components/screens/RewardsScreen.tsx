import { Gift, Lock, Check, Trophy } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Reward } from '../../hooks/useDiavazo';

interface RewardsScreenProps {
  points: number;
  rewards: Reward[];
  onClaimReward: (rewardId: string) => void;
}

const rewardIcons: Record<string, string> = {
  '1': '🔖',
  '2': '🎨',
  '3': '👤',
  '4': '📜',
};

export function RewardsScreen({ points, rewards, onClaimReward }: RewardsScreenProps) {
  const availableRewards = rewards.filter((r) => !r.claimed);
  const claimedRewards = rewards.filter((r) => r.claimed);

  return (
    <div className="flex flex-col gap-6 p-6 max-w-2xl mx-auto">
      <div className="text-center space-y-2 pt-8">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Gift className="w-10 h-10 text-purple-600" />
        </div>
        <h1 className="text-3xl text-purple-600">Recompensas</h1>
        <p className="text-gray-600">Troque seus pontos por recompensas especiais</p>
      </div>

      <Card className="p-4 bg-gradient-to-br from-yellow-50 to-orange-50 border-orange-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Trophy className="w-8 h-8 text-orange-600" />
            <div>
              <div className="text-sm text-gray-600">Seus Pontos</div>
              <div className="text-2xl font-medium">{points}</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-600">Disponíveis</div>
            <div className="text-lg font-medium text-purple-600">
              {availableRewards.length} recompensas
            </div>
          </div>
        </div>
      </Card>

      {availableRewards.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-medium text-lg">Disponíveis para Resgate</h3>
          {availableRewards.map((reward) => {
            const canAfford = points >= reward.cost;
            return (
              <Card key={reward.id} className="p-5">
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{rewardIcons[reward.id] || '🎁'}</div>
                  <div className="flex-1">
                    <h4 className="font-medium text-lg mb-1">{reward.name}</h4>
                    <p className="text-sm text-gray-600 mb-3">{reward.description}</p>
                    <div className="flex items-center justify-between">
                      <Badge
                        variant={canAfford ? 'default' : 'secondary'}
                        className={canAfford ? 'bg-purple-600' : ''}
                      >
                        {reward.cost} pontos
                      </Badge>
                      <Button
                        onClick={() => onClaimReward(reward.id)}
                        disabled={!canAfford}
                        size="sm"
                        className={canAfford ? 'bg-green-600 hover:bg-green-700' : ''}
                      >
                        {canAfford ? (
                          <>
                            <Gift className="w-4 h-4 mr-1" />
                            Resgatar
                          </>
                        ) : (
                          <>
                            <Lock className="w-4 h-4 mr-1" />
                            Bloqueado
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {claimedRewards.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-medium text-lg">Já Resgatadas</h3>
          {claimedRewards.map((reward) => (
            <Card key={reward.id} className="p-5 bg-gray-50">
              <div className="flex items-start gap-4">
                <div className="text-4xl grayscale opacity-60">
                  {rewardIcons[reward.id] || '🎁'}
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-lg mb-1">{reward.name}</h4>
                  <p className="text-sm text-gray-600 mb-3">{reward.description}</p>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span className="text-sm text-green-600 font-medium">Resgatado</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {availableRewards.length === 0 && claimedRewards.length === 0 && (
        <Card className="p-8 text-center">
          <Gift className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">Nenhuma recompensa disponível no momento.</p>
        </Card>
      )}
    </div>
  );
}
