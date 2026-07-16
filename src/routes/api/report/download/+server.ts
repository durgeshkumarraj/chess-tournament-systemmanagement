import type { RequestHandler } from './$types';

const reportLines = [
	'Chess Tournament Management System',
	'Project Report',
	'',
	'Overview:',
	'This project is a web-based chess tournament management system built with SvelteKit, TypeScript, Prisma, and PostgreSQL.',
	'',
	'Main Features:',
	'- Player CRUD: create, view, update, delete, search, and paginate players.',
	'- Tournament CRUD: create, view, update, delete, search, and paginate tournaments.',
	'- Tournament assignment: add registered players to selected tournaments.',
	'- Match system: randomly pair players and randomly select winners.',
	'- Ranking: display Champion, Runner-up, and Third place from recorded match results.',
	'',
	'Technology Stack:',
	'Frontend: SvelteKit, Svelte 5, TypeScript.',
	'Backend: SvelteKit API routes and service layer.',
	'Database: PostgreSQL with Prisma ORM.',
	'',
	'Important Routes:',
	'/players - Player management.',
	'/tournaments - Tournament management.',
	'/tournament-players - Assign players to tournaments.',
	'/matches - Generate matches and view rankings.',
	'',
	'Run Commands:',
	'npm install',
	'npx.cmd prisma migrate deploy',
	'npx.cmd prisma generate',
	'npm.cmd run dev',
	'npm.cmd run check',
	'',
	'Testing Flow:',
	'1. Create players.',
	'2. Create a tournament.',
	'3. Assign players to the tournament.',
	'4. Generate random matches.',
	'5. Verify winners and final rankings.'
];

function escapePdfText(value: string) {
	return value.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

function createPdf() {
	const content = [
		'BT',
		'/F1 18 Tf',
		'50 790 Td',
		`(${escapePdfText(reportLines[0])}) Tj`,
		'/F1 11 Tf',
		'0 -24 Td',
		...reportLines.slice(1).flatMap((line) => [`(${escapePdfText(line)}) Tj`, '0 -16 Td']),
		'ET'
	].join('\n');

	const objects = [
		'1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
		'2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
		'3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>\nendobj\n',
		'4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
		`5 0 obj\n<< /Length ${content.length} >>\nstream\n${content}\nendstream\nendobj\n`
	];

	let pdf = '%PDF-1.4\n';
	const offsets = [0];

	for (const object of objects) {
		offsets.push(pdf.length);
		pdf += object;
	}

	const xrefStart = pdf.length;
	pdf += `xref\n0 ${objects.length + 1}\n`;
	pdf += '0000000000 65535 f \n';

	for (const offset of offsets.slice(1)) {
		pdf += `${String(offset).padStart(10, '0')} 00000 n \n`;
	}

	pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\n`;
	pdf += `startxref\n${xrefStart}\n%%EOF`;

	return pdf;
}

export const GET: RequestHandler = async () => {
	return new Response(createPdf(), {
		headers: {
			'Content-Type': 'application/pdf',
			'Content-Disposition': 'attachment; filename="chess-tournament-report.pdf"'
		}
	});
};
