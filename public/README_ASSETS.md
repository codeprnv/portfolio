# Visual Assets Replacement Checklist (`public/images/`)

Replace the generated dark-canvas placeholder PNGs below with your real assets before production launch. Keep filenames and aspect ratios aligned with `content/site.config.ts` and `content/projects/*.mdx` (or update paths/dimensions in those files if changing extensions to `.webp`).

| File                                              | Target Dimensions          | Aspect | Used On                             | Notes                                                                |
| :------------------------------------------------ | :------------------------- | :----- | :---------------------------------- | :------------------------------------------------------------------- |
| `public/images/portrait.png`                      | `176×176` (2x for `88×88`) | `1:1`  | `/about` (`Coordinates & Links`)    | Clean portrait photo (grayscale-to-color hover)                      |
| `public/images/projects/movieflix.png`            | `1280×720`                 | `16:9` | `/projects` & `/projects/movieflix` | Dark-mode MovieFlix UI screenshot                                    |
| `public/images/projects/validus.png`              | `1280×720`                 | `16:9` | `/projects` & `/projects/validus`   | Dark-mode Validus OpenAPI/Swagger UI screenshot                      |
| `public/images/photography/sahyadri-trek.png`     | `800×600`                  | `4:3`  | `/about` (`PhotoContactSheet`)      | Maharashtra / Sahyadri trek photo (EXIF in `content/site.config.ts`) |
| `public/images/photography/dusk-architecture.png` | `800×600`                  | `4:3`  | `/about` (`PhotoContactSheet`)      | Dusk architectural framing photo                                     |
| `public/images/photography/floral-macro.png`      | `800×600`                  | `4:3`  | `/about` (`PhotoContactSheet`)      | Monsoon floral macro shot                                            |

## Pre-Launch Reminders

- **Education (`content/resume.json`):** Replace `[TODO: Autonomous College Name — Mumbai / Thane]` with your verified institution name.
- **Contact & Health Endpoints (`content/site.config.ts`):** Confirm final `email` and health-check URLs (`aegis.codeprnv.org`, `validus.codeprnv.org`).
- **NDA Review (`content/resume.json` & `content/projects/enterprise-triage-agent.mdx`):** Confirm public disclosure level for TCS / Copilot Studio / Dynamics 365 / SAP module names before deploying live.
