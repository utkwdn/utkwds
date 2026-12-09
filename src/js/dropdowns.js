const toggles = document.querySelectorAll( '[data-toggle="dropdown"]' );

/**
 * Close every open dropdown menu and reset its toggle's aria-expanded.
 */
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

// Wire up each toggle and the menu that follows it.
toggles.forEach( ( toggle ) => {
	const menu = toggle.nextElementSibling;

	// Open this menu, closing any other open menu first.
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

	// Close the menu once one of its items is chosen.
	menu.addEventListener( 'click', ( e ) => {
		if ( e.target.classList.contains( 'dropdown-item' ) ) {
			menu.classList.remove( 'show' );
			toggle.setAttribute( 'aria-expanded', 'false' );
		}
	} );
} );

// Close menus on any click outside a toggle.
document.addEventListener( 'click', () => {
	closeDropdowns();
} );

// Close menus on Escape.
document.addEventListener( 'keydown', ( e ) => {
	if ( e.key === 'Escape' ) {
		closeDropdowns();
	}
} );
