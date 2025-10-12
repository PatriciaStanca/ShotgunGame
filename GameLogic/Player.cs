using System;

namespace ShotgunBlazor.GameLogic;

public sealed class Player
{
    public string Name { get; }
    public int Ammo { get; private set; }
    public bool IsHuman { get; }

    public Player(string name, bool isHuman)
    {
        Name = name;
        IsHuman = isHuman;
        Ammo = 0;
    }

    public void AddAmmo() => Ammo++;
    public void RemoveAmmo(int amount = 1) => Ammo = Math.Max(0, Ammo - amount);

    public bool CanShoot   => Ammo > 0;
    public bool CanShotgun => Ammo >= 3;
}

