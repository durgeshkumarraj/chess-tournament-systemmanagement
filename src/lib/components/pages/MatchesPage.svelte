<script lang="ts">
	import { onMount } from 'svelte';

	type Player = {
		id: number;
		name: string;
		email: string;
		rating: number;
	};

	type Tournament = {
		id: number;
		name: string;
		location: string;
		date: string;
	};

	type Match = {
		id: number;
		playerOne: Player;
		playerTwo: Player;
		winner: Player;
	};

	type Ranking = {
		place: number;
		player: Player;
		wins: number;
	};

	let tournaments = $state<Tournament[]>([]);
	let tournamentId = $state('');
	let matches = $state<Match[]>([]);
	let rankings = $state<Ranking[]>([]);
	let searchTerm = $state('');
	let currentPage = $state(1);
	let pageSize = $state(5);
	let isGenerating = $state(false);
	let errorMessage = $state('');
	let message = $state('');

	let filteredMatches = $derived(
		matches.filter((match) => {
			const query = searchTerm.trim().toLowerCase();
			return (
				!query ||
				match.playerOne.name.toLowerCase().includes(query) ||
				match.playerTwo.name.toLowerCase().includes(query) ||
				match.winner.name.toLowerCase().includes(query)
			);
		})
	);

	let totalPages = $derived(Math.max(1, Math.ceil(filteredMatches.length / pageSize)));
	let paginatedMatches = $derived(
		filteredMatches.slice((currentPage - 1) * pageSize, currentPage * pageSize)
	);

	async function loadTournaments() {
		const response = await fetch('/api/tournaments');
		tournaments = await response.json();
	}

	async function loadTournamentResults() {
		matches = [];
		rankings = [];
		searchTerm = '';
		currentPage = 1;
		message = '';
		errorMessage = '';

		if (!tournamentId) return;

		const [matchResponse, rankingResponse] = await Promise.all([
			fetch(`/api/matches?tournamentId=${tournamentId}`),
			fetch(`/api/rankings?tournamentId=${tournamentId}`)
		]);

		matches = await matchResponse.json();
		rankings = await rankingResponse.json();
	}

	async function generateMatches() {
		message = '';
		errorMessage = '';
		isGenerating = true;

		const response = await fetch('/api/matches/generate', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ tournamentId: Number(tournamentId) })
		});

		const data = await response.json();
		isGenerating = false;

		if (!response.ok) {
			errorMessage = data.error || 'Failed to generate matches';
			return;
		}

		matches = data;
		searchTerm = '';
		currentPage = 1;
		message = 'Matches generated and winners recorded.';

		const rankingResponse = await fetch(`/api/rankings?tournamentId=${tournamentId}`);
		rankings = await rankingResponse.json();
	}

	function placeLabel(place: number) {
		if (place === 1) return '1st';
		if (place === 2) return '2nd';
		return '3rd';
	}

	function rankingCaption(ranking: Ranking) {
		if (ranking.place === 1) {
			return ranking.wins === 1 ? 'Champion - 1 win' : `Champion - ${ranking.wins} wins`;
		}

		if (ranking.place === 2) {
			return ranking.wins === 1 ? 'Runner-up - 1 win' : `Runner-up - ${ranking.wins} wins`;
		}

		return ranking.wins === 1 ? 'Third place - 1 win' : `Third place - ${ranking.wins} wins`;
	}

	function previousPage() {
		currentPage = Math.max(1, currentPage - 1);
	}

	function nextPage() {
		currentPage = Math.min(totalPages, currentPage + 1);
	}

	onMount(loadTournaments);
</script>

<svelte:head>
	<title>Matches & Rankings | Chess Tournament</title>
</svelte:head>

<main class="page-shell">
	<section class="page-header">
		<div>
			<p class="eyebrow">Match System</p>
			<h1>Matches & Rankings</h1>
		</div>

		<a class="button-link" href="/tournament-players">Assign Players</a>
	</section>

	<section class="panel section-block">
		<div class="section-heading">
			<h2>Generate Random Matches</h2>
		</div>

		<form
			class="match-controls"
			onsubmit={(event) => {
				event.preventDefault();
				generateMatches();
			}}
		>
			<label>
				<span>Tournament</span>
				<select bind:value={tournamentId} onchange={loadTournamentResults} required>
					<option value="">Select Tournament</option>
					{#each tournaments as tournament}
						<option value={tournament.id}>{tournament.name}</option>
					{/each}
				</select>
			</label>

			<button type="submit" disabled={!tournamentId || isGenerating}>
				{isGenerating ? 'Generating...' : 'Generate Matches'}
			</button>
		</form>

		{#if message}
			<p class="message success">{message}</p>
		{/if}

		{#if errorMessage}
			<p class="error-message">{errorMessage}</p>
		{/if}
	</section>

	<section class="ranking-grid section-block">
		{#each [1, 2, 3] as place}
			{@const ranking = rankings.find((item) => item.place === place)}
			<div class:champion={place === 1} class="ranking-card">
				<span class="place">{placeLabel(place)}</span>
				{#if ranking}
					<strong>{ranking.player.name}</strong>
					<span class="muted">{rankingCaption(ranking)}</span>
				{:else}
					<strong>Pending</strong>
					<span class="muted">Generate matches</span>
				{/if}
			</div>
		{/each}
	</section>

	<section class="panel">
		<div class="section-heading list-heading">
			<div>
				<h2>Match Results</h2>
				<span class="muted">{filteredMatches.length} matches</span>
			</div>

			<label class="search-field">
				<span>Search</span>
				<input
					type="search"
					placeholder="Search player or winner"
					bind:value={searchTerm}
					oninput={() => (currentPage = 1)}
				/>
			</label>
		</div>

		{#if !tournamentId}
			<div class="empty-state">Select a tournament to view match results.</div>
		{:else if filteredMatches.length === 0}
			<div class="empty-state">No matches found.</div>
		{:else}
			<div class="table-wrap">
				<table>
					<thead>
						<tr>
							<th>Match</th>
							<th>Player One</th>
							<th>Player Two</th>
							<th>Winner</th>
						</tr>
					</thead>
					<tbody>
						{#each paginatedMatches as match, index}
							<tr>
								<td>Match {(currentPage - 1) * pageSize + index + 1}</td>
								<td>{match.playerOne.name}</td>
								<td>{match.playerTwo.name}</td>
								<td><span class="badge">{match.winner.name}</span></td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>

			<div class="pagination">
				<span>Page {currentPage} of {totalPages}</span>
				<div class="actions">
					<button class="ghost-button" type="button" onclick={previousPage} disabled={currentPage === 1}>
						Previous
					</button>
					<button
						class="ghost-button"
						type="button"
						onclick={nextPage}
						disabled={currentPage === totalPages}
					>
						Next
					</button>
				</div>
			</div>
		{/if}
	</section>
</main>

<style>
	.section-block {
		margin-bottom: 18px;
	}

	.match-controls {
		display: grid;
		grid-template-columns: minmax(260px, 1fr) auto;
		gap: 14px;
		align-items: end;
	}

	.ranking-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 14px;
	}

	.ranking-card {
		display: grid;
		gap: 8px;
		border: 1px solid #dde5ee;
		border-radius: 8px;
		background: #ffffff;
		padding: 18px;
		box-shadow: 0 10px 24px rgba(15, 23, 42, 0.04);
	}

	.ranking-card.champion {
		border-color: #b8cdfc;
		background: #f7faff;
	}

	.place {
		color: #155eef;
		font-size: 0.76rem;
		font-weight: 900;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	.ranking-card strong {
		color: #0f172a;
		font-size: 1.05rem;
	}

	.list-heading {
		align-items: end;
	}

	.list-heading > div {
		display: grid;
		gap: 4px;
	}

	.search-field {
		width: min(320px, 100%);
	}

	.pagination {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		margin-top: 14px;
		color: #64748b;
		font-size: 0.85rem;
		font-weight: 750;
	}

	.message,
	.error-message {
		margin: 14px 0 0;
	}

	.success {
		border-style: solid;
		border-color: #bbf7d0;
		background: #f0fdf4;
		color: #15803d;
	}

	@media (max-width: 860px) {
		.match-controls,
		.ranking-grid {
			grid-template-columns: 1fr;
		}

		.list-heading,
		.pagination {
			align-items: stretch;
			flex-direction: column;
		}
	}
</style>
