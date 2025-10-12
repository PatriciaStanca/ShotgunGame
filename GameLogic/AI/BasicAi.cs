using System;

namespace ShotgunBlazor.GameLogic.AI;

public sealed class BasicAi : IGameAi
{
    private int _opponentRecentLoads = 0;

    public void ObserveOpponent(ShotgunBlazor.GameLogic.ActionType opponentAction)
    {
        if (opponentAction == ShotgunBlazor.GameLogic.ActionType.Ladda) _opponentRecentLoads++;
        else _opponentRecentLoads = Math.Max(0, _opponentRecentLoads - 1);
    }

    public ShotgunBlazor.GameLogic.ActionType Choose(
        ShotgunBlazor.GameLogic.Player self,
        ShotgunBlazor.GameLogic.Player opponent,
        Random rng)
    {
        int loadBias = Math.Clamp(_opponentRecentLoads, 0, 3);

        if (self.Ammo == 0) return ShotgunBlazor.GameLogic.ActionType.Ladda;

        if (self.CanShotgun && rng.NextDouble() < 0.20)
            return ShotgunBlazor.GameLogic.ActionType.Shotgun;

        if (opponent.Ammo == 0)
        {
            double pShoot = 0.55 + 0.1 * loadBias;
            if (self.CanShoot && rng.NextDouble() < pShoot)
                return ShotgunBlazor.GameLogic.ActionType.Skjuta;

            return ShotgunBlazor.GameLogic.ActionType.Ladda;
        }

        if (self.Ammo == 1 && opponent.Ammo >= 2 && rng.NextDouble() < 0.45)
            return ShotgunBlazor.GameLogic.ActionType.Blocka;

        if (self.Ammo >= 2 && opponent.Ammo <= 1 && rng.NextDouble() < 0.6)
            return ShotgunBlazor.GameLogic.ActionType.Skjuta;

        double r = rng.NextDouble();
        if (r < 0.40 && self.CanShoot) return ShotgunBlazor.GameLogic.ActionType.Skjuta;
        if (r < 0.60) return ShotgunBlazor.GameLogic.ActionType.Blocka;

        return ShotgunBlazor.GameLogic.ActionType.Ladda;
    }
}
