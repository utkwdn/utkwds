<?php
/**
 * Server render for the Gradient Hero block.
 *
 * The following variables are exposed to the file:
 *   $attributes (array): The block attributes.
 *   $content (string): The block default content.
 *   $block (WP_Block): The block instance.
 *
 * Markup is mirrored in edit.js so style.scss applies in both places. The
 * data-animate attribute only exists here, so the hidden pre-animation state
 * never applies in the editor.
 *
 * @package utkwds
 */

$utkwds_hg_media_id   = isset( $attributes['mediaId'] ) ? absint( $attributes['mediaId'] ) : 0;
$utkwds_hg_media_url  = isset( $attributes['mediaUrl'] ) ? $attributes['mediaUrl'] : '';
$utkwds_hg_alt        = isset( $attributes['alt'] ) ? $attributes['alt'] : '';
$utkwds_hg_mobile_id  = isset( $attributes['mobileMediaId'] ) ? absint( $attributes['mobileMediaId'] ) : 0;
$utkwds_hg_mobile_url = isset( $attributes['mobileMediaUrl'] ) ? $attributes['mobileMediaUrl'] : '';
$utkwds_hg_fade       = ! empty( $attributes['smokeyFade'] );
$utkwds_hg_heading    = isset( $attributes['heading'] ) ? $attributes['heading'] : '';
$utkwds_hg_body       = isset( $attributes['body'] ) ? $attributes['body'] : '';
$utkwds_hg_link_url   = isset( $attributes['linkUrl'] ) ? trim( $attributes['linkUrl'] ) : '';
$utkwds_hg_link_text  = isset( $attributes['linkText'] ) ? $attributes['linkText'] : '';

// Above-the-fold image: no lazy loading, high priority. Alt is the block's own
// copy (taken from the Media Library on select, like core Image/Cover), so
// later library edits don't change it and an empty value marks it decorative.
$utkwds_hg_image = '';
if ( $utkwds_hg_media_id ) {
	$utkwds_hg_image = wp_get_attachment_image(
		$utkwds_hg_media_id,
		'full',
		false,
		array(
			'class'         => 'hero-gradient__image',
			'alt'           => $utkwds_hg_alt,
			'sizes'         => '100vw',
			'loading'       => false,
			'fetchpriority' => 'high',
		)
	);
}

// Fall back to the stored URL if the attachment is gone, then to the theme
// placeholder (matches edit.js) so the hero never renders without a photo.
// The placeholder is always decorative; the stored alt only describes the
// editor's chosen image.
if ( ! $utkwds_hg_image ) {
	if ( ! $utkwds_hg_media_url ) {
		$utkwds_hg_media_url = get_theme_file_uri( 'assets/images/repeat-placeholder-1700x700.jpg' );
		$utkwds_hg_alt       = '';
	}

	$utkwds_hg_image = sprintf(
		'<img class="hero-gradient__image" src="%s" alt="%s" fetchpriority="high" />',
		esc_url( $utkwds_hg_media_url ),
		esc_attr( $utkwds_hg_alt )
	);
}

// Optional mobile image swaps in below the 600px breakpoint via <picture>,
// so phones only download the mobile crop. Same fallback order as above.
$utkwds_hg_mobile_srcset = '';
if ( $utkwds_hg_mobile_id ) {
	$utkwds_hg_mobile_srcset = wp_get_attachment_image_srcset( $utkwds_hg_mobile_id, 'full' );
	if ( ! $utkwds_hg_mobile_srcset ) {
		$utkwds_hg_mobile_srcset = wp_get_attachment_image_url( $utkwds_hg_mobile_id, 'full' );
	}
}
if ( ! $utkwds_hg_mobile_srcset && $utkwds_hg_mobile_url ) {
	$utkwds_hg_mobile_srcset = esc_url( $utkwds_hg_mobile_url );
}

$utkwds_hg_mobile_source = '';
if ( $utkwds_hg_mobile_srcset ) {
	$utkwds_hg_mobile_source = sprintf(
		'<source media="(max-width: 599px)" srcset="%s" sizes="100vw" />',
		esc_attr( $utkwds_hg_mobile_srcset )
	);
}

$utkwds_hg_overlay_class = 'hero-gradient__overlay';
if ( $utkwds_hg_fade ) {
	$utkwds_hg_overlay_class .= ' hero-gradient__overlay--smokey-fade';
}

$utkwds_hg_wrapper_attributes = get_block_wrapper_attributes(
	array( 'data-animate' => '' )
);
?>
<div <?php echo $utkwds_hg_wrapper_attributes; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
	<picture>
		<?php echo $utkwds_hg_mobile_source; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
		<?php echo $utkwds_hg_image; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
	</picture>
	<span class="<?php echo esc_attr( $utkwds_hg_overlay_class ); ?>" aria-hidden="true"></span>
	<div class="hero-gradient__content">
		<?php if ( '' !== trim( wp_strip_all_tags( $utkwds_hg_heading ) ) ) : ?>
			<h1 class="wp-block-heading hero-gradient__title"><?php echo wp_kses_post( $utkwds_hg_heading ); ?></h1>
		<?php endif; ?>

		<?php if ( '' !== trim( wp_strip_all_tags( $utkwds_hg_body ) ) ) : ?>
			<p class="is-style-utkwds-paragraph-large hero-gradient__body"><?php echo wp_kses_post( $utkwds_hg_body ); ?></p>
		<?php endif; ?>

		<?php if ( $utkwds_hg_link_url && '' !== trim( wp_strip_all_tags( $utkwds_hg_link_text ) ) ) : ?>
			<p class="is-style-utkwds-cta-link hero-gradient__link-wrap">
				<a class="hero-gradient__link" href="<?php echo esc_url( $utkwds_hg_link_url ); ?>"><?php echo wp_kses_post( $utkwds_hg_link_text ); ?></a>
			</p>
		<?php endif; ?>
	</div>
</div>
