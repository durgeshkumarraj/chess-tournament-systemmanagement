# Chess Tournament Management System - 7 Slide Presentation

## Slide 1: Project Title

**Chess Tournament Management System**

- Web application for managing chess tournaments.
- Built using SvelteKit, TypeScript, Prisma, and PostgreSQL.
- Supports player management, tournament management, match generation, and rankings.

Presenter:

```text
Name: ____________________
Course/Class: ____________________
```

---

## Slide 2: Project Objective

**Objective**

To build a complete tournament management system that can:

- Manage players using CRUD operations.
- Manage tournaments using CRUD operations.
- Assign players to tournaments.
- Generate random matches.
- Select random winners.
- Store match results.
- Display final ranking: 1st, 2nd, and 3rd.

---

## Slide 3: Technology Stack

**Frontend**

- SvelteKit
- Svelte 5
- TypeScript
- Responsive component-based UI

**Backend**

- SvelteKit API routes
- Service layer for business logic

**Database**

- PostgreSQL
- Prisma ORM

**Development Tools**

- Vite
- npm
- Prisma CLI

---

## Slide 4: Folder Structure

```text
src/
  lib/
    components/
      layout/
        AppShell.svelte
      pages/
        DashboardPage.svelte
        PlayersPage.svelte
        TournamentsPage.svelte
        TournamentPlayersPage.svelte
        MatchesPage.svelte
    server/
      db/
        index.ts
      services/
        playerService.ts
        tournamentService.ts
        tournamentPlayerService.ts
        matchService.ts
  routes/
    players/
    tournaments/
    tournament-players/
    matches/
    api/
```

**Structure Explanation**

- `routes`: SvelteKit route entry points.
- `components/pages`: Main UI page components.
- `components/layout`: Shared navigation and layout.
- `server/services`: Business logic.
- `routes/api`: Backend API endpoints.
- `prisma`: Database schema and migrations.

---

## Slide 5: Database Design

**Main Models**

- `Player`
- `Tournament`
- `TournamentPlayer`
- `Match`

**Relationships**

- One player can join many tournaments.
- One tournament can have many players.
- `TournamentPlayer` connects players and tournaments.
- A match belongs to one tournament.
- A match has player one, player two, and winner.

```text
Player <-> TournamentPlayer <-> Tournament
Tournament -> Match
Match -> PlayerOne
Match -> PlayerTwo
Match -> Winner
```

---

## Slide 6: System Workflow

**Application Flow**

1. Create players.
2. Create tournament.
3. Assign players to tournament.
4. Generate random knockout matches.
5. Random winners are selected.
6. Winners advance until champion is found.
7. Final rankings are displayed.

**Ranking Output**

- 1st: Champion
- 2nd: Runner-up
- 3rd: Third place

---

## Slide 7: Run Commands and Testing

**Install**

```bash
npm install
```

**Database**

```bash
createdb -U postgres -h localhost -p 5432 chessdb
npx.cmd prisma migrate deploy
npx.cmd prisma generate
```

**Run Project**

```bash
npm.cmd run dev
```

Open:

```text
http://localhost:5173
```

**Check Project**

```bash
npm.cmd run check
```

**Testing**

- Test player CRUD.
- Test tournament CRUD.
- Assign players to tournament.
- Generate matches.
- Verify winners and top 3 rankings.
