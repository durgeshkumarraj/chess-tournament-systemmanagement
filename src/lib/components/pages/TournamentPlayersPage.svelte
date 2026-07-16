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

	type TournamentPlayer = {
		id: number;
		player: Player;
	};

	let tournaments = $state<Tournament[]>([]);
	let players = $state<Player[]>([]);
	let tournamentPlayers = $state<TournamentPlayer[]>([]);
	let tournamentId = $state('');
	let playerId = $state('');
	let searchTerm = $state('');
	let currentPage = $state(1);
	let pageSize = $state(5);
	let message = $state('');
	let errorMessage = $state('');

	let filteredTournamentPlayers = $derived(
		tournamentPlayers.filter(({ player }) => {
			const query = searchTerm.trim().toLowerCase();
			return (
				!query ||
				player.name.toLowerCase().includes(query) ||
				player.email.toLowerCase().includes(query) ||
				String(player.rating).includes(query)
			);
		})
	);

	let totalPages = $derived(Math.max(1, Math.ceil(filteredTournamentPlayers.length / pageSize)));
	let paginatedTournamentPlayers = $derived(
		filteredTournamentPlayers.slice((currentPage - 1) * pageSize, currentPage * pageSize)
	);

	async function loadData() {
		const [tournamentResponse, playerResponse] = await Promise.all([
			fetch('/api/tournaments'),
			fetch('/api/players')
		]);

		tournaments = await tournamentResponse.json();
		players = await playerResponse.json();
	}

	async function loadTournamentPlayers() {
		tournamentPlayers = [];
		searchTerm = '';
		currentPage = 1;
		message = '';
		errorMessage = '';

		if (!tournamentId) return;

		const response = await fetch(`/api/tournamentPlayers?tournamentId=${tournamentId}`);
		tournamentPlayers = await response.json();
	}

	async function addPlayer() {
		message = '';
		errorMessage = '';

		if (!tournamentId || !playerId) {
			errorMessage = 'Select a tournament and a player.';
			return;
		}

		const response = await fetch('/api/tournamentPlayers', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({
				tournamentId: Number(tournamentId),
				playerId: Number(playerId)
			})
		});

		const data = await response.json();

		if (!response.ok) {
			errorMessage = data.error || 'Failed to add player';
			return;
		}

		playerId = '';
		message = 'Player added to tournament.';
		await loadTournamentPlayers();
	}

	function previousPage() {
		currentPage = Math.max(1, currentPage - 1);
	}

	function nextPage() {
		currentPage = Math.min(totalPages, currentPage + 1);
	}

	onMount(loadData);
</script>

<svelte:head>
	<title>Assign Players | Chess Tournament</title>
</svelte:head>

<main class="page-shell">
	<section class="page-header">
		<div>
			<p class="eyebrow">Tournament Setup</p>
			<h1>Assign Players</h1>
		</div>

		<a class="button-link" href="/matches">Generate Matches</a>
	</section>

	<section class="panel section-block">
		<div class="section-heading">
			<h2>Add Player to Tournament</h2>
		</div>

		<form
			class="assignment-grid"
			onsubmit={(event) => {
				event.preventDefault();
				addPlayer();
			}}
		>
			<label>
				<span>Tournament</span>
				<select bind:value={tournamentId} onchange={loadTournamentPlayers} required>
					<option value="">Select Tournament</option>
					{#each tournaments as tournament}
						<option value={tournament.id}>{tournament.name}</option>
					{/each}
				</select>
			</label>

			<label>
				<span>Player</span>
				<select bind:value={playerId} required>
					<option value="">Select Player</option>
					{#each players as player}
						<option value={player.id}>{player.name} ({player.rating})</option>
					{/each}
				</select>
			</label>

			<button type="submit">Add Player</button>
		</form>

		{#if message}
			<p class="message success">{message}</p>
		{/if}

		{#if errorMessage}
			<p class="error-message">{errorMessage}</p>
		{/if}
	</section>

	<section class="panel">
		<div class="section-heading list-heading">
			<div>
				<h2>Players in Tournament</h2>
				<span class="muted">{filteredTournamentPlayers.length} assigned</span>
			</div>

			<label class="search-field">
				<span>Search</span>
				<input
					type="search"
					placeholder="Search assigned players"
					bind:value={searchTerm}
					oninput={() => (currentPage = 1)}
				/>
			</label>
		</div>

		{#if !tournamentId}
			<div class="empty-state">Select a tournament to view assigned players.</div>
		{:else if filteredTournamentPlayers.length === 0}
			<div class="empty-state">No assigned players match your search.</div>
		{:else}
			<div class="table-wrap">
				<table>
					<thead>
						<tr>
							<th>ID</th>
							<th>Username</th>
							<th>Email</th>
							<th>Rating</th>
						</tr>
					</thead>
					<tbody>
						{#each paginatedTournamentPlayers as tournamentPlayer}
							<tr>
								<td>#{tournamentPlayer.player.id}</td>
								<td><strong>{tournamentPlayer.player.name}</strong></td>
								<td>{tournamentPlayer.player.email}</td>
								<td><span class="badge">{tournamentPlayer.player.rating}</span></td>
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

	.assignment-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) auto;
		gap: 14px;
		align-items: end;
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
		.assignment-grid,
		.list-heading,
		.pagination {
			grid-template-columns: 1fr;
			align-items: stretch;
			flex-direction: column;
		}
	}
</style>
