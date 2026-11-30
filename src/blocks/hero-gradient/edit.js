/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-i18n/
 */
import { __ } from '@wordpress/i18n';

/**
 * Block editor components.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/
 */
import {
	useBlockProps,
	BlockControls,
	InspectorControls,
	MediaReplaceFlow,
	MediaUpload,
	MediaUploadCheck,
	RichText,
} from '@wordpress/block-editor';

/**
 * Editor UI components.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-components/
 */
import {
	PanelBody,
	TextControl,
	TextareaControl,
	ToggleControl,
	Button,
	ExternalLink,
} from '@wordpress/components';

/**
 * Lets webpack process CSS, SASS or SCSS files referenced in JavaScript files.
 * Those files can contain any CSS code that gets applied to the editor.
 *
 * @see https://www.npmjs.com/package/@wordpress/scripts#using-css
 */
import './editor.scss';

/**
 * Shown until an image is chosen. Matches the fallback in render.php.
 * Imported so webpack bundles it and resolves the URL itself.
 */
import PLACEHOLDER_URL from '../../assets/images/repeat-placeholder-1700x700.jpg';

/**
 * The edit function mirrors the markup in render.php so the shared
 * style.scss applies in both places, with the text editable in place.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#edit
 *
 * @param {Object}   props               Block props.
 * @param {Object}   props.attributes    Block attributes.
 * @param {Function} props.setAttributes Setter for block attributes.
 *
 * @return {Element} Element to render.
 */
export default function Edit( { attributes, setAttributes } ) {
	const {
		mediaId,
		mediaUrl,
		alt,
		mobileMediaId,
		mobileMediaUrl,
		smokeyFade,
		heading,
		body,
		linkUrl,
		linkText,
	} = attributes;
	const blockProps = useBlockProps();

	// Copy the library alt once on select, like core Image/Cover.
	const onSelectMedia = ( media ) =>
		setAttributes( {
			mediaId: media.id,
			mediaUrl: media.url,
			alt: media.alt || '',
		} );

	const onRemoveMedia = () =>
		setAttributes( { mediaId: 0, mediaUrl: '', alt: '' } );

	const onSelectMobileMedia = ( media ) =>
		setAttributes( { mobileMediaId: media.id, mobileMediaUrl: media.url } );

	const onRemoveMobileMedia = () =>
		setAttributes( { mobileMediaId: 0, mobileMediaUrl: '' } );

	return (
		<>
			<BlockControls group="other">
				<MediaReplaceFlow
					mediaId={ mediaId }
					mediaURL={ mediaUrl }
					allowedTypes={ [ 'image' ] }
					accept="image/*"
					onSelect={ onSelectMedia }
					name={
						mediaUrl
							? __( 'Replace image', 'utk-wds' )
							: __( 'Add image', 'utk-wds' )
					}
				/>
			</BlockControls>
			<InspectorControls>
				<PanelBody title={ __( 'Background Image', 'utk-wds' ) }>
					<p>
						{ __(
							'A placeholder image shows until one is chosen.',
							'utk-wds'
						) }
					</p>
					{ mediaUrl && (
						<img
							className="hero-gradient__image-preview"
							src={ mediaUrl }
							alt=""
						/>
					) }
					{ mediaUrl && (
						<TextareaControl
							__nextHasNoMarginBottom
							label={ __( 'Alternative text', 'utk-wds' ) }
							value={ alt }
							onChange={ ( value ) =>
								setAttributes( { alt: value } )
							}
							help={
								<>
									<ExternalLink href="https://www.w3.org/WAI/tutorials/images/decision-tree/">
										{ __(
											'Describe the purpose of the image.',
											'utk-wds'
										) }
									</ExternalLink>
									<br />
									{ __(
										'Leave empty if decorative.',
										'utk-wds'
									) }
								</>
							}
						/>
					) }
					<div className="hero-gradient__image-actions">
						<MediaUploadCheck>
							<MediaUpload
								value={ mediaId }
								allowedTypes={ [ 'image' ] }
								onSelect={ onSelectMedia }
								render={ ( { open } ) => (
									<Button
										variant="secondary"
										onClick={ open }
									>
										{ mediaUrl
											? __( 'Replace image', 'utk-wds' )
											: __( 'Add image', 'utk-wds' ) }
									</Button>
								) }
							/>
						</MediaUploadCheck>
						{ mediaUrl && (
							<Button
								variant="secondary"
								isDestructive
								onClick={ onRemoveMedia }
							>
								{ __( 'Remove image', 'utk-wds' ) }
							</Button>
						) }
					</div>
				</PanelBody>
				<PanelBody title={ __( 'Mobile Image', 'utk-wds' ) }>
					<p>
						{ __(
							'Optional. Replaces the background image on screens narrower than 600px. Use a taller crop so the subject stays in frame. Falls back to the background image when empty. Uses the background image’s alternative text, so both should show the same subject.',
							'utk-wds'
						) }
					</p>
					{ mobileMediaUrl && (
						<img
							className="hero-gradient__image-preview"
							src={ mobileMediaUrl }
							alt=""
						/>
					) }
					<div className="hero-gradient__image-actions">
						<MediaUploadCheck>
							<MediaUpload
								value={ mobileMediaId }
								allowedTypes={ [ 'image' ] }
								onSelect={ onSelectMobileMedia }
								render={ ( { open } ) => (
									<Button
										variant="secondary"
										onClick={ open }
									>
										{ mobileMediaUrl
											? __(
													'Replace mobile image',
													'utk-wds'
											  )
											: __(
													'Add mobile image',
													'utk-wds'
											  ) }
									</Button>
								) }
							/>
						</MediaUploadCheck>
						{ mobileMediaUrl && (
							<Button
								variant="secondary"
								isDestructive
								onClick={ onRemoveMobileMedia }
							>
								{ __( 'Remove mobile image', 'utk-wds' ) }
							</Button>
						) }
					</div>
				</PanelBody>
				<PanelBody title={ __( 'Overlay', 'utk-wds' ) }>
					<ToggleControl
						__nextHasNoMarginBottom
						label={ __( 'Fade to smokey', 'utk-wds' ) }
						help={ __(
							'Fades the bottom of the image into smokey so it blends into a smokey section below.',
							'utk-wds'
						) }
						checked={ smokeyFade }
						onChange={ ( value ) =>
							setAttributes( { smokeyFade: value } )
						}
					/>
				</PanelBody>
				<PanelBody title={ __( 'Link', 'utk-wds' ) }>
					<TextControl
						__nextHasNoMarginBottom
						__next40pxDefaultSize
						label={ __( 'URL', 'utk-wds' ) }
						help={ __(
							'Paste the full URL, such as a page or a YouTube video. The link is hidden on the page until both a URL and link text are added.',
							'utk-wds'
						) }
						type="url"
						placeholder="https://"
						value={ linkUrl }
						onChange={ ( value ) =>
							setAttributes( { linkUrl: value } )
						}
					/>
				</PanelBody>
			</InspectorControls>
			<div { ...blockProps }>
				<picture>
					{ mobileMediaUrl && (
						<source
							media="(max-width: 599px)"
							srcSet={ mobileMediaUrl }
						/>
					) }
					<img
						className="hero-gradient__image"
						src={ mediaUrl || PLACEHOLDER_URL }
						alt=""
					/>
				</picture>
				<span
					className={
						'hero-gradient__overlay' +
						( smokeyFade
							? ' hero-gradient__overlay--smokey-fade'
							: '' )
					}
					aria-hidden="true"
				/>
				<div className="hero-gradient__content">
					<RichText
						tagName="h1"
						className="wp-block-heading hero-gradient__title"
						value={ heading }
						onChange={ ( value ) =>
							setAttributes( { heading: value } )
						}
						placeholder={ __( 'Add heading…', 'utk-wds' ) }
						allowedFormats={ [ 'core/italic' ] }
					/>
					<RichText
						tagName="p"
						className="is-style-utkwds-paragraph-large hero-gradient__body"
						value={ body }
						onChange={ ( value ) =>
							setAttributes( { body: value } )
						}
						placeholder={ __(
							'Optional body copy: 25 words or fewer. Orient users to what the page is about before they scroll.',
							'utk-wds'
						) }
						allowedFormats={ [ 'core/bold', 'core/italic' ] }
					/>
					<p
						className={
							'is-style-utkwds-cta-link hero-gradient__link-wrap' +
							( linkUrl ? '' : ' is-missing-url' )
						}
					>
						<RichText
							tagName="a"
							className="hero-gradient__link"
							value={ linkText }
							onChange={ ( value ) =>
								setAttributes( { linkText: value } )
							}
							placeholder={ __( 'Add link text', 'utk-wds' ) }
							allowedFormats={ [] }
						/>
					</p>
				</div>
			</div>
		</>
	);
}
