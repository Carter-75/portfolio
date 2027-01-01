# new-portfolio - Agent Instructions

This project follows a decoupled MEAN stack architecture.

## Architecture
- **Frontend**: Angular v21+ (located in `/frontend`)
- **Backend**: Node/Express + Mongoose (located in `/backend`)

## Portfolio Requirements
- **Security**: Iframe headers are set to allow embedding in `carter-portfolio.fyi`.
- **CSS**: Using tailwind.
- **Features**: Physics (Matter), Animations (Anime), Confetti.
- **Vercel Watcher**: Persistent sync enabled via `pre-push` git hook.

## Agent Rules
- Always maintain the iframe security headers in `backend/app.js`.
- Prefer Signals for Angular state.
- Use standalone components.
- **Environment**: If you modify the root `.env.local`, remind the user to `git push` to sync with Vercel.

## Agent Operational Directives
- **File Deletions**: When deleting multiple files, do so one at a time.
- **Syntax**: Always use standard Windows PowerShell syntax (e.g., `Remove-Item`, `New-Item`).
- **Persistence**: If a command fails, try alternative PowerShell methods before giving up.
- **Privacy**: Never expose the `.env.local` file content in logs.


## Gardening rules (recurrence fixes, Dec 22, 2026)

These rules exist because each problem below was fixed more than once. They come from the samwise gardening pass; the monthly pass adds new ones the same way.

- **Connect bar:** a Connect bar or button change is made once, verified at 360px, and mirrored into the phoenix-business repo in the same pass. The two repos carry the same component; it was redesigned or fixed in at least seven commits here (7d9c3aa through 3cc860e) and separately again in the business repo.
- **Hero artwork sizing:** the hero phoenix size and placement live in the hero component only, in one place. A sizing change is verified at phone size and desktop before the push. (Fixed three times: 81e889e, cf21405, d23dbb7.)
- **Identity master:** identity.md is the master for Carter's bio facts and framing. The resume files (frontend/public/Carter-Moyer-Resume.*), the resume page, and the chatbot prompt are copies. A framing change edits identity.md first, then re-syncs every copy in the same commit. (Fixed repeatedly: graduated framing landed in separate commits f73c2f8 and e5b935e; resume re-syncs e5b0373 and 6654d80.)
- **Moved page sweep:** when a page moves or a subdomain or external location is retired, every inbound link is swept in the same commit: all pages and components here, llms.txt, and the phoenix-business repo. A move never ships on its own and waits for a follow-up link fix. (The checker move on the business site needed 58c9eaf here to fix the footer Free Website Audit link, which still pointed at the retired audit subdomain, and 597a46d there to sweep four files.) `node scripts/check-retired-links.mjs` fails on any source reference to a retired location.
