# True Jobs India

India's most trusted government job portal. Provides accurate, timely, and comprehensive updates about government job vacancies, examination results, admit cards, and scholarships.

## Repository
[GitHub Repository](https://github.com/raunak7176/web)

## Tech Stack
- **Framework:** Next.js 14 (App Router)
- **Database & Auth:** Firebase (Firestore, Authentication)
- **Styling:** Tailwind CSS, Shadcn UI
- **AI:** Genkit
- **Icons:** Lucide React

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

## GitHub Push Instructions (for IDX/Firebase Studio)

Agar aapko terminal mein `askpass.sh` ya authentication error aa rahi hai, to niche diye gaye steps follow karein:

### Step 1: GitHub Token Banayein
1. GitHub par jayein: **Settings** -> **Developer Settings** -> **Personal Access Tokens** -> **Tokens (classic)**.
2. **Generate new token (classic)** par click karein.
3. Note mein `IDX Push` likhein aur **'repo'** scope ko select karein.
4. **Generate token** par click karein aur us code (token) ko **Copy** kar lein.

### Step 2: Terminal Command Chalayein
Terminal mein niche di gayi command chalayein (apna token paste karke):

```bash
# Remote URL ko token ke saath update karein
git remote set-url origin https://APNA_TOKEN_YAHAN_DAALEIN@github.com/raunak7176/web.git

# Ab code push karein
git push -u origin main
```

**Dhyan dein:** `APNA_TOKEN_YAHAN_DAALEIN` ki jagah apna copy kiya hua token paste karein.

## License
© 2024 True Jobs India. All rights reserved.
