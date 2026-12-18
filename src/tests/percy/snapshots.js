/**
 * Snapshot list for `percy snapshot`.
 *
 * Reads the kitchen sink pages exported during the Tugboat build and skips
 * the "All Patterns" pages, since every pattern already has its own page.
 *
 * Run: npx -y @percy/cli@1.33.1 snapshot snapshots.js
 */

const fs = require( 'fs' );

const jsonFilePath = '/var/www/html/exported_pages.json';

module.exports = () => {
	const pages = JSON.parse( fs.readFileSync( jsonFilePath, 'utf8' ) );

	return pages
		.filter( ( page ) => page.url && ! /All Patterns/i.test( page.post_title ) )
		.map( ( page ) => ( {
			name: new URL( page.url ).pathname,
			url: page.url,
			waitForTimeout: 500,
		} ) );
};
