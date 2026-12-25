<?php
/**
 * Plugin Name:       Little Monster
 * Plugin URI:        https://www.cbx-configurator.com/en/little-monster/wordpress
 * Description:       A little monster that lives on your website. It walks on your headings, swings from your boxes and steals the mouse pointer.
 * Version:           1.0.0
 * Requires at least: 6.3
 * Requires PHP:      7.4
 * Author:            CBX Configurator
 * Author URI:        https://www.cbx-configurator.com
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       little-monster
 *
 * @package Little_Monster
 */

defined( 'ABSPATH' ) || exit;

/**
 * Loads the monster on the front end and offers its settings under Settings > Little Monster.
 */
class Little_Monster_Plugin {

	const VERSION = '1.0.0';
	const OPTION  = 'little_monster';

	/**
	 * The settings and their defaults.
	 *
	 * @return array
	 */
	public static function defaults() {
		return array(
			'on'         => 1,
			'breaks'     => 1,
			'shy'        => 0,
			'credit'     => 0,
			'trampoline' => '',
			'except'     => '',
			'paths'      => '',
		);
	}

	/**
	 * The settings as saved, with defaults for the rest.
	 *
	 * @return array
	 */
	public static function settings() {
		return wp_parse_args( (array) get_option( self::OPTION, array() ), self::defaults() );
	}

	/**
	 * Hooks everything up.
	 */
	public static function init() {
		add_action( 'wp_enqueue_scripts', array( __CLASS__, 'enqueue' ) );
		add_action( 'wp_footer', array( __CLASS__, 'credit' ) );
		add_action( 'admin_menu', array( __CLASS__, 'menu' ) );
		add_action( 'admin_init', array( __CLASS__, 'register' ) );
		add_filter( 'plugin_action_links_' . plugin_basename( __FILE__ ), array( __CLASS__, 'links' ) );
	}

	/**
	 * Whether the monster may come to this page. Never where people pay or sign in, and not in a preview.
	 *
	 * @return bool
	 */
	public static function welcome() {
		$set  = self::settings();
		$come = ! empty( $set['on'] ) && ! is_preview() && ! is_customize_preview();
		foreach ( array( 'is_cart', 'is_checkout', 'is_account_page' ) as $check ) {
			if ( function_exists( $check ) && $check() ) {
				$come = false;
			}
		}
		$uri  = isset( $_SERVER['REQUEST_URI'] ) ? esc_url_raw( wp_unslash( $_SERVER['REQUEST_URI'] ) ) : '';
		$path = untrailingslashit( (string) wp_parse_url( $uri, PHP_URL_PATH ) );
		foreach ( preg_split( '/\R/', $set['paths'] ) as $line ) {
			$line = trim( $line );
			if ( '' !== $line && fnmatch( untrailingslashit( $line ), $path ) ) {
				$come = false;
			}
		}
		/**
		 * Filters whether the monster may come to the current page.
		 *
		 * @param bool $come Whether it may.
		 */
		return (bool) apply_filters( 'little_monster_welcome', $come );
	}

	/**
	 * Loads the script. It is part of the plugin: nothing is loaded from another server, and nothing is sent anywhere.
	 */
	public static function enqueue() {
		if ( ! self::welcome() ) {
			return;
		}
		$set     = self::settings();
		$options = array( 'shy' => (bool) $set['shy'] );
		if ( empty( $set['breaks'] ) ) {
			$options['breaks'] = false;
		}
		foreach ( array( 'trampoline', 'except' ) as $name ) {
			if ( '' !== $set[ $name ] ) {
				$options[ $name ] = $set[ $name ];
			}
		}
		/**
		 * Filters the options handed to LittleMonster.start().
		 *
		 * @param array $options See https://github.com/rovexo/little-monster#options.
		 */
		$options = apply_filters( 'little_monster_options', $options );
		wp_enqueue_script(
			'little-monster',
			plugins_url( 'assets/little-monster.min.js', __FILE__ ),
			array(),
			self::VERSION,
			array( 'in_footer' => true )
		);
		wp_add_inline_script(
			'little-monster',
			sprintf( 'addEventListener("load",()=>setTimeout(()=>LittleMonster.start(%s),1500));', wp_json_encode( (object) $options, JSON_HEX_TAG | JSON_HEX_AMP ) )
		);
	}

	/**
	 * A line at the end of the page that says where the monster comes from. Off until somebody switches it on.
	 */
	public static function credit() {
		$set = self::settings();
		if ( empty( $set['credit'] ) || ! self::welcome() ) {
			return;
		}
		printf(
			'<p class="little-monster-credit" style="text-align:center;font-size:13px"><a href="%s" rel="nofollow">%s</a></p>',
			esc_url( 'https://www.cbx-configurator.com/en/little-monster' ),
			esc_html__( 'Little Monster by CBX', 'little-monster' )
		);
	}

	/**
	 * The settings page.
	 */
	public static function menu() {
		add_options_page( __( 'Little Monster', 'little-monster' ), __( 'Little Monster', 'little-monster' ), 'manage_options', 'little-monster', array( __CLASS__, 'page' ) );
	}

	/**
	 * Registers the option.
	 */
	public static function register() {
		register_setting(
			'little_monster',
			self::OPTION,
			array(
				'type'              => 'array',
				'sanitize_callback' => array( __CLASS__, 'clean' ),
			)
		);
	}

	/**
	 * Cleans what the form sends.
	 *
	 * @param mixed $input The form's values.
	 * @return array
	 */
	public static function clean( $input ) {
		$input = (array) $input;
		$clean = array();
		foreach ( self::defaults() as $name => $default ) {
			$value = isset( $input[ $name ] ) ? $input[ $name ] : '';
			if ( is_int( $default ) ) {
				$clean[ $name ] = empty( $value ) ? 0 : 1;
			} else {
				$clean[ $name ] = 'paths' === $name ? sanitize_textarea_field( $value ) : sanitize_text_field( $value );
			}
		}
		return $clean;
	}

	/**
	 * A link to the settings in the list of plugins.
	 *
	 * @param array $links The plugin's links.
	 * @return array
	 */
	public static function links( $links ) {
		array_unshift( $links, sprintf( '<a href="%s">%s</a>', esc_url( admin_url( 'options-general.php?page=little-monster' ) ), esc_html__( 'Settings', 'little-monster' ) ) );
		return $links;
	}

	/**
	 * Prints the settings page.
	 */
	public static function page() {
		$set   = self::settings();
		$boxes = array(
			'on'     => array( __( 'The monster is at home', 'little-monster' ), __( 'It never comes to the cart, the checkout or the account pages of WooCommerce, nor to people who asked their system for less motion.', 'little-monster' ) ),
			'breaks' => array( __( 'It may break pictures', 'little-monster' ), __( 'Now and then a picture gives way under it. It is mended after 20 seconds.', 'little-monster' ) ),
			'shy'    => array( __( 'It is shy', 'little-monster' ), __( 'It waits for the second page a visitor opens.', 'little-monster' ) ),
			'credit' => array( __( 'Say where it comes from', 'little-monster' ), __( 'Adds a small line with a link to the end of the page. It makes its makers happy.', 'little-monster' ) ),
		);
		$texts = array(
			'trampoline' => array( __( 'Trampoline', 'little-monster' ), __( 'A CSS selector of a round button that keeps to the window, such as your chat or “back to top” button. The monster jumps on it.', 'little-monster' ), '#back-to-top' ),
			'except'     => array( __( 'Stay away from pages with', 'little-monster' ), __( 'A CSS selector. On a page that has such an element, the monster does not come.', 'little-monster' ), 'form.contact' ),
		);
		?>
		<div class="wrap">
			<h1><?php esc_html_e( 'Little Monster', 'little-monster' ); ?></h1>
			<form method="post" action="options.php">
				<?php settings_fields( 'little_monster' ); ?>
				<table class="form-table" role="presentation">
				<?php foreach ( $boxes as $name => $text ) : ?>
					<tr><th scope="row"><?php echo esc_html( $text[0] ); ?></th><td>
						<label><input type="checkbox" name="<?php echo esc_attr( self::OPTION . "[$name]" ); ?>" value="1" <?php checked( $set[ $name ] ); ?>> <?php echo esc_html( $text[1] ); ?></label>
					</td></tr>
				<?php endforeach; ?>
				<?php foreach ( $texts as $name => $text ) : ?>
					<tr><th scope="row"><label for="lm-<?php echo esc_attr( $name ); ?>"><?php echo esc_html( $text[0] ); ?></label></th><td>
						<input class="regular-text code" id="lm-<?php echo esc_attr( $name ); ?>" name="<?php echo esc_attr( self::OPTION . "[$name]" ); ?>" value="<?php echo esc_attr( $set[ $name ] ); ?>" placeholder="<?php echo esc_attr( $text[2] ); ?>">
						<p class="description"><?php echo esc_html( $text[1] ); ?></p>
					</td></tr>
				<?php endforeach; ?>
					<tr><th scope="row"><label for="lm-paths"><?php esc_html_e( 'Not on these pages', 'little-monster' ); ?></label></th><td>
						<textarea class="regular-text code" rows="4" id="lm-paths" name="<?php echo esc_attr( self::OPTION . '[paths]' ); ?>" placeholder="/contact&#10;/shop/*"><?php echo esc_textarea( $set['paths'] ); ?></textarea>
						<p class="description"><?php esc_html_e( 'One path per line. * stands for anything.', 'little-monster' ); ?></p>
					</td></tr>
				</table>
				<?php submit_button(); ?>
			</form>
		</div>
		<?php
	}
}

Little_Monster_Plugin::init();
