# ShotgunGame (Blazor WebAssembly)

A simple “Shotgun” turn-based duel made with **Blazor WebAssembly**.  
Player vs CPU: choose **Shoot**, **Reload**, or **Block**; first to land a valid shot wins.

> **Note about assets:** Game art (sprites/backgrounds) is **not** stored in this repo due to licensing.  
> You’ll download them yourself (free) and place the PNGs into `wwwroot/assets/` as described below.

---

## Contents
- [Requirements](#requirements)
- [Quick start](#quick-start)
- [Get the art (required for visuals)](#get-the-art-required-for-visuals)
- [Controls](#controls)
- [Folder layout](#folder-layout)
- [Build & publish](#build--publish)
- [Troubleshooting](#troubleshooting)
- [Attribution & licensing](#attribution--licensing)

---

## Requirements
- [.NET SDK 9.0](https://dotnet.microsoft.com/) (or the SDK version used in `ShotgunBlazor.csproj`)
- A modern browser (WebAssembly enabled)

Check your SDK:
```bash
dotnet --info
