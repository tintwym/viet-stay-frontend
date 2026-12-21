# An Việt frontend

Next.js guest site. Talks to the Spring Boot API in `../backend`.

```bash
cp .env.example .env
npm install
npm run dev
```

Uses **`.env` only** (no `.env.local`).

Requires the backend at `NEXT_PUBLIC_API_URL` (default `http://localhost:4851`).

## Routes

- `/` home
- `/tours`, `/tours/[slug]`
- `/homestays`, `/homestays/[slug]`
- `/plan` AI trip planner
- `/booking` inquiry form
