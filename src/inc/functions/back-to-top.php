<?php
/**
 * Back to top button on single posts.
 *
 * Hooked to the footer rather than placed in single.html, since custom post
 * types without their own template also use single.html.
 *
 * @package utkwds
 */

/**
 * Enqueue back to top script on single posts.
 */
function utkwds_back_to_top_script() {
	if ( ! is_singular( 'post' ) ) {
		return;
	}

	$asset = include get_parent_theme_file_path( '/js/back-to-top.asset.php' );
	wp_enqueue_script( 'utkwds-back-to-top', get_parent_theme_file_uri( '/js/back-to-top.js' ), $asset['dependencies'], $asset['version'], true );
}
add_action( 'wp_enqueue_scripts', 'utkwds_back_to_top_script' );

/**
 * Output the back to top button on single posts. It stays hidden until the
 * script reveals it on scroll.
 */
function utkwds_back_to_top_button() {
	if ( ! is_singular( 'post' ) ) {
		return;
	}
	?>
	<button type="button" class="utkwds-back-to-top" aria-label="<?php esc_attr_e( 'Back to top', 'utkwds' ); ?>" title="<?php esc_attr_e( 'Back to top', 'utkwds' ); ?>" hidden>
		<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false"><path fill-rule="evenodd" d="M7.646 4.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1-.708.708L8 5.707l-5.646 5.647a.5.5 0 0 1-.708-.708z"/></svg>
	</button>
	<?php
}
add_action( 'wp_footer', 'utkwds_back_to_top_button' );
