<script lang="ts">
	import { page } from '$app/state';

	let { children } = $props();

	const navItems = [
		{ href: '/', label: 'Dashboard' },
		{ href: '/players', label: 'Players' },
		{ href: '/tournaments', label: 'Tournaments' },
		{ href: '/tournament-players', label: 'Assign Players' },
		{ href: '/matches', label: 'Matches' }
	];

	function isActive(href: string) {
		return href === '/' ? page.url.pathname === href : page.url.pathname.startsWith(href);
	}
</script>

<svelte:head>
	<title>Chess Tournament Management</title>
</svelte:head>

<div class="app-shell">
	<header class="topbar">
		<a class="brand" href="/">
			<span class="brand-mark">CT</span>
			<span>
				<strong>Chess Tournament</strong>
				<small>Management System</small>
			</span>
		</a>

		<nav aria-label="Primary navigation">
			{#each navItems as item}
				<a class:active={isActive(item.href)} href={item.href}>
					{item.label}
				</a>
			{/each}
		</nav>
	</header>

	{@render children()}
</div>

<style>
	:global(*) {
		box-sizing: border-box;
	}

	:global(body) {
		margin: 0;
		min-width: 320px;
		background: #f6f8fb;
		color: #172033;
		font-family:
			Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
		font-size: 15px;
	}

	:global(a) {
		color: inherit;
		text-decoration: none;
	}

	.app-shell {
		min-height: 100vh;
	}

	.topbar {
		position: sticky;
		top: 0;
		z-index: 50;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 28px;
		min-height: 68px;
		border-bottom: 1px solid #dbe3ee;
		background: rgba(255, 255, 255, 0.82);
		padding: 10px max(24px, calc((100vw - 1240px) / 2));
		backdrop-filter: blur(12px);
		box-shadow: 0 10px 28px rgba(15, 23, 42, 0.06);
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 10px;
		min-width: 250px;
	}

	.brand-mark {
		display: inline-grid;
		width: 38px;
		height: 38px;
		place-items: center;
		border-radius: 7px;
		background: #155eef;
		color: #ffffff;
		font-weight: 850;
	}

	.brand strong,
	.brand small {
		display: block;
	}

	.brand strong {
		color: #0f172a;
		font-size: 0.98rem;
		line-height: 1.1;
	}

	.brand small {
		margin-top: 3px;
		color: #64748b;
		font-size: 0.76rem;
		font-weight: 700;
	}

	nav {
		display: flex;
		align-items: center;
		gap: 4px;
		overflow-x: auto;
	}

	nav a {
		border-radius: 6px;
		color: #475569;
		font-size: 0.9rem;
		font-weight: 750;
		padding: 8px 12px;
		white-space: nowrap;
	}

	nav a:hover,
	nav a.active {
		background: #eaf1ff;
		color: #155eef;
	}

	:global(.page-shell) {
		width: min(1240px, calc(100% - 40px));
		margin: 0 auto;
		padding: 26px 0 42px;
	}

	:global(.page-header) {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 24px;
		margin-bottom: 20px;
	}

	:global(.eyebrow) {
		margin: 0 0 6px;
		color: #64748b;
		font-size: 0.72rem;
		font-weight: 800;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	:global(h1),
	:global(h2),
	:global(h3),
	:global(p) {
		margin-top: 0;
	}

	:global(h1) {
		margin-bottom: 0;
		color: #0f172a;
		font-size: clamp(1.75rem, 3vw, 2.35rem);
		line-height: 1.08;
	}

	:global(h2) {
		margin-bottom: 0;
		color: #172033;
		font-size: 1.02rem;
		font-weight: 800;
	}

	:global(.panel),
	:global(.metric-card) {
		border: 1px solid #dbe3ee;
		border-radius: 8px;
		background: #ffffff;
		box-shadow: 0 10px 24px rgba(15, 23, 42, 0.04);
	}

	:global(.panel) {
		padding: 18px;
	}

	:global(.section-heading) {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 16px;
		margin-bottom: 16px;
		padding-bottom: 12px;
		border-bottom: 1px solid #e8edf4;
	}

	:global(.form-grid) {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr)) auto;
		gap: 14px;
		align-items: end;
	}

	:global(label) {
		display: grid;
		gap: 6px;
		color: #334155;
		font-size: 0.82rem;
		font-weight: 750;
	}

	:global(input),
	:global(select) {
		width: 100%;
		height: 40px;
		border: 1px solid #cfd8e3;
		border-radius: 6px;
		background: #ffffff;
		color: #172033;
		font: inherit;
		font-size: 0.9rem;
		padding: 0 12px;
		outline: none;
	}

	:global(input::placeholder) {
		color: #94a3b8;
		font-weight: 600;
	}

	:global(input:focus),
	:global(select:focus) {
		border-color: #155eef;
		background: #ffffff;
		box-shadow: 0 0 0 4px rgba(21, 94, 239, 0.12);
	}

	:global(button),
	:global(.button-link) {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-height: 40px;
		border: 0;
		border-radius: 6px;
		background: #155eef;
		color: #ffffff;
		cursor: pointer;
		font: inherit;
		font-size: 0.9rem;
		font-weight: 800;
		padding: 0 14px;
		white-space: nowrap;
	}

	:global(button:hover),
	:global(.button-link:hover) {
		background: #0f4ed2;
	}

	:global(button:disabled) {
		background: #8da8df;
		cursor: not-allowed;
	}

	:global(.ghost-button) {
		border: 1px solid #cfd8e3;
		background: #ffffff;
		color: #334155;
	}

	:global(.ghost-button:hover) {
		background: #f6f8fb;
	}

	:global(.danger-button) {
		background: #dc2626;
	}

	:global(.danger-button:hover) {
		background: #b91c1c;
	}

	:global(.table-wrap) {
		overflow-x: auto;
		border: 1px solid #e8edf4;
		border-radius: 8px;
	}

	:global(table) {
		width: 100%;
		min-width: 700px;
		border-collapse: collapse;
	}

	:global(th),
	:global(td) {
		border-bottom: 1px solid #e8edf4;
		padding: 12px 14px;
		text-align: left;
		vertical-align: middle;
	}

	:global(th) {
		background: #f8fafc;
		color: #475569;
		font-size: 0.72rem;
		font-weight: 850;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	:global(td) {
		color: #334155;
		font-size: 0.9rem;
	}

	:global(tbody tr:hover) {
		background: #f8fbff;
	}

	:global(tbody tr:last-child td) {
		border-bottom: 0;
	}

	:global(.muted) {
		color: #64748b;
	}

	:global(.badge) {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-width: 60px;
		border-radius: 999px;
		background: #eaf1ff;
		color: #155eef;
		font-size: 0.78rem;
		font-weight: 850;
		padding: 4px 9px;
	}

	:global(.empty-state),
	:global(.message) {
		border: 1px dashed #cfd8e3;
		border-radius: 8px;
		background: #f8fafc;
		color: #64748b;
		font-weight: 750;
		padding: 18px;
	}

	:global(.error-message) {
		border: 1px solid #fecdd3;
		border-radius: 6px;
		background: #fff1f2;
		color: #be123c;
		font-weight: 750;
		padding: 12px 14px;
	}

	:global(.actions) {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}

	:global(.actions button) {
		min-height: 34px;
		padding: 0 12px;
	}

	@media (max-width: 860px) {
		.topbar,
		:global(.page-header) {
			align-items: stretch;
			flex-direction: column;
		}

		.brand {
			min-width: 0;
		}

		:global(.form-grid) {
			grid-template-columns: 1fr;
		}

		:global(button) {
			width: 100%;
		}
	}

	@media (max-width: 520px) {
		.topbar {
			padding: 12px 10px;
		}

		:global(.page-shell) {
			width: min(100% - 20px, 1240px);
			padding: 24px 0 36px;
		}

		:global(.panel) {
			padding: 16px;
		}
	}
</style>
