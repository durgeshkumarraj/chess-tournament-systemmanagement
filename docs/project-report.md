# Chess Tournament Management System - Project Report

## 1. Project Overview

The Chess Tournament Management System is a web-based application built to manage chess players, tournaments, player assignments, match generation, match results, and final rankings. The system provides a clean admin interface where organizers can create players, create tournaments, assign players to tournaments, randomly generate matches, record random winners, and view the final top three ranking.

## 2. Objective

The objective of this project is to satisfy the assignment requirements:

- Perform CRUD operations on players.
- Store player information in a database.
- Perform CRUD operations on tournaments.
- Add players to tournaments.
- Implement a random match system.
- Randomly pair players and randomly select winners.
- Record match results.
- Display final rankings: 1st, 2nd, and 3rd place.

## 3. Technology Stack

| Layer | Technology |
| --- | --- |
| Frontend | SvelteKit, Svelte 5, TypeScript |
| Backend | SvelteKit API routes |
| Database ORM | Prisma |
| Database | PostgreSQL |
| Build Tool | Vite |
| Styling | Component CSS and shared app shell styles |

## 4. Core Features

### Player Management

The player module supports:

- Create player
- View player list
- Update player
- Delete player
- Search players
- Paginate player records

Player fields:

- ID
- Username
- Email
- Rating

### Tournament Management

The tournament module supports:

- Create tournament
- View tournament list
- Update tournament
- Delete tournament
- Search tournaments
- Paginate tournament records

Tournament fields:

- ID
- Name
- Location
- Date

### Add Players to Tournament

The assignment module supports:

- Select a tournament
- Select a player
- Add the player to the tournament
- Prevent duplicate player assignment using a unique database constraint
- Search assigned players
- Paginate assigned player list

### Match System

The match module supports:

- Select a tournament
- Generate random knockout matches
- Randomly pair active players
- Randomly choose winners
- Advance winners until a champion is found
- Store all match records in the database

### Ranking System

The ranking system:

- Counts wins from recorded match results.
- Sorts players by win count.
- Uses player rating as a tie-breaker.
- Displays the top three:
  - 1st: Champion
  - 2nd: Runner-up
  - 3rd: Third place

## 5. Database Design

The database contains four main models:

### Player

Stores player details.

```prisma
model Player {
  id          Int      @id @default(autoincrement())
  name        String
  email       String   @unique
  rating      Int
  tournaments TournamentPlayer[]
  matches1    Match[] @relation("PlayerOne")
  matches2    Match[] @relation("PlayerTwo")
  wins        Match[] @relation("Winner")
}
```

### Tournament

Stores tournament details.

```prisma
model Tournament {
  id        Int      @id @default(autoincrement())
  name      String
  location  String
  date      DateTime
  players   TournamentPlayer[]
  matches   Match[]
}
```

### TournamentPlayer

Stores many-to-many relationship between players and tournaments.

```prisma
model TournamentPlayer {
  id           Int @id @default(autoincrement())
  playerId     Int
  tournamentId Int

  player       Player @relation(fields: [playerId], references: [id])
  tournament   Tournament @relation(fields: [tournamentId], references: [id])

  @@unique([playerId, tournamentId])
}
```

### Match

Stores match pairings and winner details.

```prisma
model Match {
  id            Int @id @default(autoincrement())
  tournamentId  Int
  playerOneId   Int
  playerTwoId   Int
  winnerId      Int

  tournament Tournament @relation(fields: [tournamentId], references: [id])
  playerOne  Player @relation("PlayerOne", fields: [playerOneId], references: [id])
  playerTwo  Player @relation("PlayerTwo", fields: [playerTwoId], references: [id])
  winner     Player @relation("Winner", fields: [winnerId], references: [id])
}
```

## 6. Folder Structure

```text
chess-tournament-system/
  docs/
    project-report.md
    presentation-7-slides.md
  prisma/
    migrations/
    schema.prisma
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
      +layout.svelte
      +page.svelte
      players/
        +page.svelte
      tournaments/
        +page.svelte
      tournament-players/
        +page.svelte
      matches/
        +page.svelte
      api/
        players/
          +server.ts
          [id]/
            +server.ts
        tournaments/
          +server.ts
          [id]/
            +server.ts
        tournamentPlayers/
          +server.ts
        matches/
          +server.ts
          generate/
            +server.ts
        rankings/
          +server.ts
  package.json
  prisma.config.ts
  vite.config.ts
```

## 7. Route Structure

### UI Routes

| Route | Purpose |
| --- | --- |
| `/` | Dashboard |
| `/players` | Player CRUD |
| `/tournaments` | Tournament CRUD |
| `/tournament-players` | Assign players to tournaments |
| `/matches` | Generate matches and view rankings |

### API Routes

| API Route | Method | Purpose |
| --- | --- | --- |
| `/api/players` | GET | Get all players |
| `/api/players` | POST | Create player |
| `/api/players/[id]` | GET | Get player by ID |
| `/api/players/[id]` | PUT | Update player |
| `/api/players/[id]` | DELETE | Delete player |
| `/api/tournaments` | GET | Get all tournaments |
| `/api/tournaments` | POST | Create tournament |
| `/api/tournaments/[id]` | GET | Get tournament by ID |
| `/api/tournaments/[id]` | PUT | Update tournament |
| `/api/tournaments/[id]` | DELETE | Delete tournament |
| `/api/tournamentPlayers?tournamentId=ID` | GET | Get players assigned to tournament |
| `/api/tournamentPlayers` | POST | Add player to tournament |
| `/api/matches?tournamentId=ID` | GET | Get tournament matches |
| `/api/matches/generate` | POST | Generate random knockout matches |
| `/api/rankings?tournamentId=ID` | GET | Get final rankings |

## 8. Application Flow

1. Admin opens the dashboard.
2. Admin creates players from the Players page.
3. Admin creates tournaments from the Tournaments page.
4. Admin assigns players to a selected tournament.
5. Admin opens the Matches page.
6. Admin selects a tournament.
7. Admin clicks Generate Matches.
8. System randomly pairs players and records random winners.
9. Winners advance in knockout style until a champion is found.
10. Ranking cards display Champion, Runner-up, and Third place.

## 9. Random Match Algorithm

The match generation service works like this:

1. Fetch assigned players for the selected tournament.
2. Validate that at least two players exist.
3. Shuffle players randomly.
4. Pair players two-by-two.
5. Select one random winner for each match.
6. Winner advances to next round.
7. If there is an odd player, that player receives a bye and advances.
8. Continue until only one champion remains.
9. Delete old matches for the tournament and save the newly generated matches.
10. Ranking is calculated from saved winner records.

## 10. Setup and Run Commands

### Install dependencies

```bash
npm install
```

### Create PostgreSQL database

If the database does not exist:

```bash
createdb -U postgres -h localhost -p 5432 chessdb
```

### Environment variable

Create or verify `.env`:

```env
DATABASE_URL="postgresql://postgres:admin%40123@localhost:5432/chessdb"
```

### Apply Prisma migrations

```bash
npx.cmd prisma migrate deploy
```

### Generate Prisma client

```bash
npx.cmd prisma generate
```

### Run development server

```bash
npm.cmd run dev
```

Open:

```text
http://localhost:5173
```

### Run project check

```bash
npm.cmd run check
```

### Build project

```bash
npm.cmd run build
```

### Preview build

```bash
npm.cmd run preview
```

## 11. Testing Steps

### Test Player Management

1. Go to `/players`.
2. Add a player.
3. Edit the player.
4. Search the player.
5. Add more than five players and test pagination.
6. Delete a player.

### Test Tournament Management

1. Go to `/tournaments`.
2. Create a tournament.
3. Edit the tournament.
4. Search tournaments.
5. Add more than five tournaments and test pagination.
6. Delete a tournament.

### Test Assign Players

1. Go to `/tournament-players`.
2. Select a tournament.
3. Select a player.
4. Click Add Player.
5. Verify assigned player appears.
6. Try adding the same player again and confirm duplicate is blocked.

### Test Match System and Ranking

1. Go to `/matches`.
2. Select a tournament.
3. Before generating matches, rankings should show Pending.
4. Click Generate Matches.
5. Confirm match results are displayed.
6. Confirm winners are shown in the Match Results table.
7. Confirm ranking cards display Champion, Runner-up, and Third place.

## 12. Conclusion

The Chess Tournament Management System meets the assignment requirements by providing CRUD operations for players and tournaments, assigning players to tournaments, generating random knockout matches, recording results, and displaying final rankings. The project uses a professional SvelteKit structure with clean UI routes, reusable page components, server services, Prisma ORM, and PostgreSQL database storage.
