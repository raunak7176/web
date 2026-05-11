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

1. **GitHub Token Banayein:**
   - GitHub -> Settings -> Developer Settings -> Personal Access Tokens -> Tokens (classic).
   - Ek naya token banayein aur `repo` permission select karein.

2. **Terminal mein yeh command chalayein:**
   ```bash
   # Remote URL ko token ke saath update karein
   git remote set-url origin https://APNA_TOKEN_YAHAN_DAALEIN@github.com/raunak7176/web.git
   
   # Ab code push karein
   git push -u origin main
   ```

## License
© 2024 True Jobs India. All rights reserved.
