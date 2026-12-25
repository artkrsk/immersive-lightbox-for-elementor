<?php
/**
 * Corrections for vendor/arts/elementor-stubs/elementor-stubs.php, in two
 * flavors — both stating what the real Elementor source actually does, so a
 * call site can be typed honestly rather than worked around.
 *
 * Kits Manager: the installed stubs already declare a @return on both methods
 * (`int|string|false` for get_active_id, `mixed` for get_current_settings), so
 * here get_active_id widens to `mixed` and get_current_settings is restated.
 * Confirmed against core/kits/manager.php that both methods return a value.
 *
 * Loose array: a bare `array` carries no key type, so at level max anything
 * built on top of it stays `array<mixed>` however many string keys are added.
 * Confirmed against includes/controls/url.php that the returned literal is
 * keyed by strings throughout.
 */

namespace Elementor\Core\Kits;

class Manager {
	/** @return mixed */
	public function get_active_id() {}

	/**
	 * @param string|null $setting
	 * @return mixed
	 */
	public function get_current_settings( $setting = null ) {}
}

namespace Elementor;

class Control_URL {
	/** @return array<string, mixed> */
	protected function get_default_settings() {}
}
