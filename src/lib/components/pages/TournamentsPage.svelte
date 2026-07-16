<script lang="ts">
	import { onMount } from 'svelte';

	type Tournament = {
		id: number;
		name: string;
		location: string;
		date: string;
	};

	let tournaments = $state<Tournament[]>([]);
	let editingId = $state<number | null>(null);
	let name = $state('');
	let location = $state('');
	let date = $state('');
	let searchTerm = $state('');
	let currentPage = $state(1);
	let pageSize = $state(5);
	let isSaving = $state(false);
	let errorMessage = $state('');

	let filteredTournaments = $derived(
		tournaments.filter((tournament) => {
			const query = searchTerm.trim().toLowerCase();
			return (
				!query ||
				tournament.name.toLowerCase().includes(query) ||
				tournament.location.toLowerCase().includes(query) ||
				new Date(tournament.date).toLocaleDateString().toLowerCase().includes(query)
			);
		})
	);

	let totalPages = $derived(Math.max(1, Math.ceil(filteredTournaments.length / pageSize)));
	let paginatedTournaments = $derived(
		filteredTournaments.slice((currentPage - 1) * pageSize, currentPage * pageSize)
	);

	async function loadTournaments() {
		const response = await fetch('/api/tournaments');
		tournaments = await response.json();
	}

	function toDateInput(value: string) {
		return value ? new Date(value).toISOString().slice(0, 10) : '';
	}

	function resetForm() {
		editingId = null;
		name = '';
		location = '';
		date = '';
		errorMessage = '';
	}

	function editTournament(tournament: Tournament) {
		editingId = tournament.id;
		name = tournament.name;
		location = tournament.location;
		date = toDateInput(tournament.date);
		errorMessage = '';
	}

	async function saveTournament() {
		errorMessage = '';
		isSaving = true;

		const url = editingId ? `/api/tournaments/${editingId}` : '/api/tournaments';
		const method = editingId ? 'PUT' : 'POST';
		const response = await fetch(url, {
			method,
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ name, location, date })
		});

		const data = await response.json();
		isSaving = false;

		if (!response.ok) {
			errorMessage = data.error || 'Failed to save tournament';
			return;
		}

		resetForm();
		await loadTournaments();
	}

	function previousPage() {
		currentPage = Math.max(1, currentPage - 1);
	}

	function nextPage() {
		currentPage = Math.min(totalPages, currentPage + 1);
	}

	async function deleteTournament(id: number) {
		const response = await fetch(`/api/tournaments/${id}`, {
			method: 'DELETE'
		});

		if (!response.ok) {
			const data = await response.json();
			errorMessage = data.error || 'Failed to delete tournament';
			return;
		}

		await loadTournaments();
	}

	onMount(loadTournaments);
</script>

<svelte:head>
	<title>Tournaments | Chess Tournament</title>
</svelte:head>

<main class="page-shell">
	<section class="page-header">
		<div>
			<p class="eyebrow">Tournament Management</p>
			<h1>Tournaments</h1>
		</div>

		<a class="button-link" href="/tournament-players">Assign Players</a>
	</section>

	<section class="panel section-block" aria-labelledby="tournament-form-title">
		<div class="section-heading">
			<h2 id="tournament-form-title">{editingId ? 'Edit Tournament' : 'Create Tournament'}</h2>
			{#if editingId}
				<button class="ghost-button" type="button" onclick={resetForm}>Cancel Edit</button>
			{/if}
		</div>

		<form
			class="form-grid"
			onsubmit={(event) => {
				event.preventDefault();
				saveTournament();
			}}
		>
			<label>
				<span>Tournament Name</span>
				<input type="text" placeholder="Tournament Name" bind:value={name} required />
			</label>

			<label>
				<span>Location</span>
				<input type="text" placeholder="Location" bind:value={location} required />
			</label>

			<label>
				<span>Date</span>
				<input type="date" bind:value={date} required />
			</label>

			<button type="submit" disabled={isSaving}>
				{isSaving ? 'Saving...' : editingId ? 'Update Tournament' : 'Create Tournament'}
			</button>
		</form>

		{#if errorMessage}
			<p class="error-message">{errorMessage}</p>
		{/if}
	</section>

	<section class="panel" aria-labelledby="tournaments-title">
		<div class="section-heading list-heading">
			<div>
				<h2 id="tournaments-title">Tournament Schedule</h2>
				<span class="muted">{filteredTournaments.length} records</span>
			</div>

			<label class="search-field">
				<span>Search</span>
				<input
					type="search"
					placeholder="Search tournaments"
					bind:value={searchTerm}
					oninput={() => (currentPage = 1)}
				/>
			</label>
		</div>

		{#if filteredTournaments.length === 0}
			<div class="empty-state">No tournaments found.</div>
		{:else}
			<div class="table-wrap">
				<table>
					<thead>
						<tr>
							<th>ID</th>
							<th>Name</th>
							<th>Location</th>
							<th>Date</th>
							<th>Actions</th>
						</tr>
					</thead>
					<tbody>
						{#each paginatedTournaments as tournament}
							<tr>
								<td>#{tournament.id}</td>
								<td><strong>{tournament.name}</strong></td>
								<td>{tournament.location}</td>
								<td>{new Date(tournament.date).toLocaleDateString()}</td>
								<td>
									<div class="actions">
										<button
											class="ghost-button"
											type="button"
											onclick={() => editTournament(tournament)}
										>
											Edit
										</button>
										<button
											class="danger-button"
											type="button"
											onclick={() => deleteTournament(tournament.id)}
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
	.section-block {
		margin-bottom: 18px;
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
		.list-heading,
		.pagination {
			align-items: stretch;
			flex-direction: column;
		}
	}
</style>
