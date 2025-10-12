# 🔫 Shotgun Game in Blazor (WebAssembly)

A simple web-based **turn-based “Shotgun” duel** where you play against the CPU.  
Built with **C#**, **.NET**, and **Blazor WebAssembly**.

---

## ℹ️ About the Project

This project was developed as a school assignment.  
The goal was to implement a minimal turn-based game with a clean UI and simple logic.

It demonstrates understanding of:
- conditional logic & control flow
- state management in components
- modular game logic (separated from UI)
- basic CSS layout & layering (background, sprites, labels)
- static asset handling in web apps

> 🖼 **Important (Licensing):**  
> Game art (backgrounds & sprites) is **not stored in this repo**.  
> You must **download them yourself** and place PNGs in `wwwroot/assets/` (instructions below).  
> The repository only tracks a `.keep` file to keep the folders—no images are included.

---

## 🎮 How to Play

- Each round you and the CPU secretly choose one action:
  - 🔫 **Shoot** – requires ammo (you must have reloaded earlier).
  - 🔄 **Reload** – +1 ammo.
  - 🛡 **Block** – protects you from a shot this round.
- A shot that isn’t blocked **wins the game**.
- UI shows **U** (you) and **CPU** labels above the fighters, plus last actions.

---

## ⚙️ Requirements

- ✅ **.NET SDK 9.0** (or the version defined in the project)
- ✅ A modern browser (WebAssembly enabled)

Check your SDK:
```bash
dotnet --info
