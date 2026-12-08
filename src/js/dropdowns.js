const toggles = document.querySelectorAll( '[data-toggle="dropdown"]' );

function closeDropdowns() {
	document.querySelectorAll( '.dropdown-menu.show' ).forEach( ( menu ) => {
		menu.classList.remove( 'show' );
		const toggle = menu.previousElementSibling;
		if ( toggle ) {
			toggle.setAttribute( 'aria-expanded', 'false' );
		}
	} );
}

/**
 * Right-align a dropdown menu if, left-aligned, it would overflow the
 * right edge of the viewport. Menus stay display:block while hidden, so
 * they can be measured before being shown.
 *
 * @param {HTMLElement} menu The dropdown menu element.
 */
function positionMenu( menu ) {
	menu.classList.remove( 'dropdown-menu--end' );
	const { right } = menu.getBoundingClientRect();
	if ( right > document.documentElement.clientWidth ) {
		menu.classList.add( 'dropdown-menu--end' );
	}
}

toggles.forEach( ( toggle ) => {
	const menu = toggle.nextElementSibling;

	toggle.addEventListener( 'click', ( e ) => {
		e.stopPropagation();

		document
			.querySelectorAll( '.dropdown-menu.show' )
			.forEach( ( openMenu ) => {
				if ( openMenu !== menu ) {
					openMenu.classList.remove( 'show' );
					const otherToggle = openMenu.previousElementSibling;
					if ( otherToggle ) {
						otherToggle.setAttribute( 'aria-expanded', 'false' );
					}
				}
			} );

		if ( ! menu.classList.contains( 'show' ) ) {
			positionMenu( menu );
		}

		const isOpen = menu.classList.toggle( 'show' );
		toggle.setAttribute( 'aria-expanded', isOpen.toString() );
	} );

	menu.addEventListener( 'click', ( e ) => {
		if ( e.target.classList.contains( 'dropdown-item' ) ) {
			menu.classList.remove( 'show' );
			toggle.setAttribute( 'aria-expanded', 'false' );
		}
	} );
} );

document.addEventListener( 'click', () => {
	closeDropdowns();
} );

document.addEventListener( 'keydown', ( e ) => {
	if ( e.key === 'Escape' ) {
		closeDropdowns();
	}
} );
