<script lang="ts">
	const workflow = [
		{
			title: 'Manage Players',
			text: 'Create player records, update ratings, and maintain the player directory.',
			href: '/players'
		},
		{
			title: 'Create Tournaments',
			text: 'Set up tournaments with name, location, and schedule details.',
			href: '/tournaments'
		},
		{
			title: 'Assign Players',
			text: 'Add registered players to a selected tournament roster.',
			href: '/tournament-players'
		},
		{
			title: 'Generate Matches',
			text: 'Randomly pair players, record winners, and view the final top 3 ranking.',
			href: '/matches'
		}
	];
</script>

<svelte:head>
	<title>Dashboard | Chess Tournament</title>
</svelte:head>

<main class="page-shell">
	<section class="page-header">
		<div>
			<p class="eyebrow">Admin Dashboard</p>
			<h1>Chess Tournament Management</h1>
		</div>

		<div class="header-actions">
			<a class="button-link ghost-button" href="/api/report/download" download>
				Download PDF
			</a>
			<a class="button-link" href="/players">Start Setup</a>
		</div>
	</section>

	<section class="workflow-grid" aria-label="Tournament workflow">
		{#each workflow as item, index}
			<a class="workflow-card" href={item.href}>
				<span>Step {index + 1}</span>
				<strong>{item.title}</strong>
				<p>{item.text}</p>
			</a>
		{/each}
	</section>
</main>

<style>
	.workflow-card {
		border: 1px solid #dde5ee;
		border-radius: 8px;
		background: #ffffff;
		box-shadow: 0 10px 24px rgba(15, 23, 42, 0.04);
	}

	.workflow-card p {
		color: #607086;
		line-height: 1.55;
		margin-bottom: 0;
	}

	.workflow-card span {
		color: #155eef;
		font-size: 0.72rem;
		font-weight: 900;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	.workflow-grid {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 14px;
	}

	.header-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		justify-content: flex-end;
	}

	.workflow-card {
		display: grid;
		gap: 9px;
		padding: 18px;
		transition:
			border-color 160ms ease,
			transform 160ms ease;
	}

	.workflow-card:hover {
		border-color: #155eef;
		transform: translateY(-2px);
	}

	.workflow-card strong {
		color: #172033;
		font-size: 1rem;
	}

	@media (max-width: 980px) {
		.workflow-grid {
			grid-template-columns: 1fr 1fr;
		}
	}

	@media (max-width: 620px) {
		.workflow-grid {
			grid-template-columns: 1fr;
		}

		.header-actions {
			justify-content: stretch;
		}
	}
</style>
