using System;

namespace ShotgunBlazor.GameLogic.AI;

public interface IGameAi
{
    ShotgunBlazor.GameLogic.ActionType Choose(
        ShotgunBlazor.GameLogic.Player self,
        ShotgunBlazor.GameLogic.Player opponent,
        Random rng);
}
