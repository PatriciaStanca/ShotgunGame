# Shotgun Game in Blazor (WebAssembly)

A simple web-based **turn-based “Shotgun” duel** where you play against the CPU.  
Built with **C#**, **.NET**, and **Blazor WebAssembly**.

---

## About the Project

This project was developed as a school assignment.  
The goal was to implement a minimal turn-based game with a clean UI and simple logic.

It demonstrates understanding of:
- conditional logic & control flow
- state management in components
- modular game logic (separated from UI)
- basic CSS layout & layering (background, sprites, labels)
- static asset handling in web apps

> **Important (Licensing):**  
> Game art (backgrounds & sprites) is **not stored in this repo**.  
> You must **download them yourself** and place PNGs in `wwwroot/assets/` (instructions below).  
> The repository only tracks a `.keep` file to keep the folders—no images are included.

---

## How to Play

- Each round you and the CPU secretly choose one action:
  - 🔫 **Shoot** – requires ammo (you must have reloaded earlier).
  - 🔄 **Reload** – +1 ammo.
  - 🛡 **Block** – protects you from a shot this round.
- A shot that isn’t blocked **wins the game**.
- UI shows **U** (you) and **CPU** labels above the fighters, plus last actions.

---

## Requirements

- **.NET SDK 9.0** (or the version defined in the project)
-  A modern browser (WebAssembly enabled)

Check your SDK:
```bash
dotnet --info
```
---

## Get the Art (Required for Visuals)

- Download free assets from CraftPix and copy PNGs into the paths below.

- Sources (download yourself):
  - Backgrounds: https://craftpix.net/freebies/free-city-backgrounds-pixel-art/
  - Soldier sprites: https://craftpix.net/freebies/free-soldier-sprite-sheets-pixel-art/
- Create folders (case-sensitive):
```bash
mkdir -p wwwroot/assets/bg
mkdir -p wwwroot/assets/sprites/player
mkdir -p wwwroot/assets/sprites/cpu
```

```bash
wwwroot/
  assets/
    .keep
    bg/
      city_1.png
    sprites/
      player/
        Idle.png
        Shoot.png
        Reload.png
        Block.png
      cpu/
        Idle.png
        Shoot.png
        Reload.png
        Block.png
```

---

## Folder Structure

```bash
ShotgunGame/
├── Components/                 # Razor components (sprites, UI bits)
├── GameLogic/                  # Game rules & state
├── Layout/                     # Main layout/navbar
├── Pages/                      # Pages/routes
├── wwwroot/
│   ├── assets/
│   │   ├── .keep               # Keeps the folder in git, but not the images
│   │   ├── bg/                 # Background PNGs (ignored by git)
│   │   └── sprites/            # Sprite PNGs (ignored by git)
│   ├── css/app.css             # Styles (arena, labels, scaling)
│   └── index.html
├── App.razor
├── Program.cs
├── ShotgunBlazor.csproj
└── README.md
```
