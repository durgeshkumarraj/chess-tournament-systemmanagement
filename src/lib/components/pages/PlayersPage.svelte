<script lang="ts">
	import { onMount } from 'svelte';

	type Player = {
		id: number;
		name: string;
		email: string;
		rating: number;
	};

	let players = $state<Player[]>([]);
	let editingId = $state<number | null>(null);
	let name = $state('');
	let email = $state('');
	let rating = $state(1000);
	let searchTerm = $state('');
	let currentPage = $state(1);
	let pageSize = $state(5);
	let isSaving = $state(false);
	let errorMessage = $state('');

	let filteredPlayers = $derived(
		players.filter((player) => {
			const query = searchTerm.trim().toLowerCase();
			return (
				!query ||
				player.name.toLowerCase().includes(query) ||
				player.email.toLowerCase().includes(query) ||
				String(player.rating).includes(query)
			);
		})
	);

	let totalPages = $derived(Math.max(1, Math.ceil(filteredPlayers.length / pageSize)));
	let paginatedPlayers = $derived(
		filteredPlayers.slice((currentPage - 1) * pageSize, currentPage * pageSize)
	);

	async function loadPlayers() {
		const response = await fetch('/api/players');
		players = await response.json();
	}

	function resetForm() {
		editingId = null;
		name = '';
		email = '';
		rating = 1000;
		errorMessage = '';
	}

	function editPlayer(player: Player) {
		editingId = player.id;
		name = player.name;
		email = player.email;
		rating = player.rating;
		errorMessage = '';
	}

	async function savePlayer() {
		errorMessage = '';
		isSaving = true;

		const url = editingId ? `/api/players/${editingId}` : '/api/players';
		const method = editingId ? 'PUT' : 'POST';
		const response = await fetch(url, {
			method,
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ name, email, rating: Number(rating) })
		});

		const data = await response.json();
		isSaving = false;

		if (!response.ok) {
			errorMessage = data.error || 'Failed to save player';
			return;
		}

		resetForm();
		await loadPlayers();
	}

	function previousPage() {
		currentPage = Math.max(1, currentPage - 1);
	}

	function nextPage() {
		currentPage = Math.min(totalPages, currentPage + 1);
	}

	async function deletePlayer(id: number) {
		const response = await fetch(`/api/players/${id}`, {
			method: 'DELETE'
		});

		if (!response.ok) {
			const data = await response.json();
			errorMessage = data.error || 'Failed to delete player';
			return;
		}

		await loadPlayers();
	}

	onMount(loadPlayers);
</script>

<svelte:head>
	<title>Players | Chess Tournament</title>
</svelte:head>

<main class="page-shell">
	<div class="sticky-page-tools">
		<section class="page-header">
			<div>
				<h1>Players</h1>
			</div>

			<div class="metric-card">
				<strong>{players.length}</strong>
				<span>Total Players</span>
			</div>
		</section>

		<section class="panel section-block" aria-labelledby="player-form-title">
			<div class="section-heading">
				<h2 id="player-form-title">{editingId ? 'Edit Player' : 'Add Player'}</h2>
				{#if editingId}
					<button class="ghost-button" type="button" onclick={resetForm}>Cancel Edit</button>
				{/if}
			</div>

			<form
				class="form-grid"
				onsubmit={(event) => {
					event.preventDefault();
					savePlayer();
				}}
			>
				<label>
					<span>Username</span>
					<input type="text" placeholder="Username" bind:value={name} required />
				</label>

				<label>
					<span>Email</span>
					<input type="email" placeholder="Email" bind:value={email} required />
				</label>

				<label>
					<span>Rating</span>
					<input type="number" placeholder="1000" min="0" bind:value={rating} required />
				</label>

				<button type="submit" disabled={isSaving}>
					{isSaving ? 'Saving...' : editingId ? 'Update Player' : 'Add Player'}
				</button>
			</form>

			{#if errorMessage}
				<p class="error-message">{errorMessage}</p>
			{/if}
		</section>
	</div>

	<section class="panel" aria-labelledby="players-title">
		<div class="section-heading list-heading">
			<div>
				<h2 id="players-title">Player Directory</h2>
				<span class="muted">{filteredPlayers.length} records</span>
			</div>

			<label class="search-field">
				<span>Search</span>
				<input
					type="search"
					placeholder="Search players"
					bind:value={searchTerm}
					oninput={() => (currentPage = 1)}
				/>
			</label>
		</div>

		{#if filteredPlayers.length === 0}
			<div class="empty-state">No players found.</div>
		{:else}
			<div class="table-wrap">
				<table>
					<thead>
						<tr>
							<th>ID</th>
							<th>Username</th>
							<th>Email</th>
							<th>Rating</th>
							<th>Actions</th>
						</tr>
					</thead>
					<tbody>
						{#each paginatedPlayers as player}
							<tr>
								<td>#{player.id}</td>
								<td><strong>{player.name}</strong></td>
								<td>{player.email}</td>
								<td><span class="badge">{player.rating}</span></td>
								<td>
									<div class="actions">
										<button class="ghost-button" type="button" onclick={() => editPlayer(player)}>
											Edit
										</button>
										<button
											class="danger-button"
											type="button"
											onclick={() => deletePlayer(player.id)}
										>
											Delete
										</button>
									</div>
								</td>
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
	.sticky-page-tools {
		position: sticky;
		top: 68px;
		z-index: 30;
		margin: -26px -20px 14px;
		padding: 12px 20px 12px;
		background: rgba(246, 248, 251, 0.88);
		backdrop-filter: blur(14px);
		border-bottom: 1px solid rgba(219, 227, 238, 0.85);
		box-shadow: 0 14px 30px rgba(15, 23, 42, 0.05);
	}

	.sticky-page-tools :global(.page-header) {
		margin-bottom: 12px;
	}

	.sticky-page-tools :global(h1) {
		font-size: clamp(1.6rem, 2.3vw, 2rem);
	}

	.sticky-page-tools :global(.panel) {
		padding: 14px 18px;
	}

	.sticky-page-tools :global(.section-heading) {
		margin-bottom: 12px;
		padding-bottom: 10px;
	}

	.sticky-page-tools :global(.form-grid) {
		gap: 12px;
	}

	.sticky-page-tools :global(label) {
		gap: 5px;
	}

	.sticky-page-tools :global(input) {
		height: 38px;
	}

	.sticky-page-tools :global(button) {
		min-height: 38px;
	}

	.section-block {
		margin-bottom: 0;
	}

	.metric-card {
		display: grid;
		min-width: 112px;
		padding: 10px 14px;
		text-align: right;
	}

	.metric-card strong {
		color: #155eef;
		font-size: 1.45rem;
		line-height: 1;
	}

	.metric-card span {
		margin-top: 6px;
		color: #607086;
		font-size: 0.74rem;
		font-weight: 800;
	}

	.error-message {
		margin: 14px 0 0;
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

	@media (max-width: 860px) {
		.sticky-page-tools {
			position: static;
			margin: 0 0 18px;
			padding: 0;
			background: transparent;
			border-bottom: 0;
			box-shadow: none;
			backdrop-filter: none;
		}

		.list-heading,
		.pagination {
			align-items: stretch;
			flex-direction: column;
		}
	}
</style>
