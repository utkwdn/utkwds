// Matches the back to top button on the programs page.
const SHOW_AFTER = 1200;

const button = document.querySelector( '.utkwds-back-to-top' );

if ( button ) {
	const toggleButton = () => {
		button.hidden = window.scrollY <= SHOW_AFTER;
	};

	window.addEventListener( 'scroll', toggleButton, { passive: true } );
	toggleButton();

	button.addEventListener( 'click', () => {
		const reduceMotion = window.matchMedia(
			'(prefers-reduced-motion: reduce)'
		).matches;

		// The button hides on the way up, so move focus to the main content
		// instead of leaving keyboard users at the end of the page.
		const main = document.querySelector( 'main' );
		if ( main ) {
			main.setAttribute( 'tabindex', '-1' );
			main.style.outline = 'none';
			main.focus( { preventScroll: true } );
		}

		window.scrollTo( {
			top: 0,
			behavior: reduceMotion ? 'auto' : 'smooth',
		} );
	} );
}
