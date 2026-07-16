<script lang="ts">
	let {
		tournaments = [],
		onEdit,
		onDelete
	}: {
		tournaments?: any[];
		onEdit: (tournament: any) => void;
		onDelete: (id: number) => void;
	} = $props();
</script>

<h2>Tournament List</h2>

{#if tournaments.length === 0}
	<p>No tournaments found.</p>
{:else}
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
			{#each tournaments as tournament}
				<tr>
					<td>{tournament.id}</td>
					<td>{tournament.name}</td>
					<td>{tournament.location}</td>
					<td>{new Date(tournament.date).toLocaleDateString()}</td>
					<td>
						<button
							class="edit"
							onclick={() => onEdit(tournament)}
						>
							Edit
						</button>

						<button
							class="delete"
							onclick={() => onDelete(tournament.id)}
						>
							Delete
						</button>
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
{/if}

<style>
	h2 {
		margin-bottom: 15px;
	}

	table {
		width: 100%;
		border-collapse: collapse;
		margin-top: 15px;
	}

	th,
	td {
		border: 1px solid #ddd;
		padding: 10px;
		text-align: center;
	}

	th {
		background-color: #2563eb;
		color: white;
	}

	tr:nth-child(even) {
		background-color: #f5f5f5;
	}

	button {
		padding: 6px 12px;
		margin: 0 4px;
		border: none;
		border-radius: 4px;
		cursor: pointer;
	}

	.edit {
		background-color: #22c55e;
		color: white;
	}

	.delete {
		background-color: #ef4444;
		color: white;
	}

	button:hover {
		opacity: 0.9;
	}
</style>
