<?php

/**
 * @package     plg_system_littlemonster
 *
 * @copyright   (C) 2026 CBCRV LLC <https://www.cbx-configurator.com>
 * @license     GNU General Public License version 2 or later; see LICENSE.txt
 */

\defined('_JEXEC') or die;

use Cbx\Plugin\System\Littlemonster\Extension\Littlemonster;
use Joomla\CMS\Extension\PluginInterface;
use Joomla\CMS\Factory;
use Joomla\CMS\Plugin\PluginHelper;
use Joomla\DI\Container;
use Joomla\DI\ServiceProviderInterface;

return new class () implements ServiceProviderInterface {
    public function register(Container $container): void
    {
        $container->set(
            PluginInterface::class,
            function (Container $container) {
                $plugin = new Littlemonster((array) PluginHelper::getPlugin('system', 'littlemonster'));
                $plugin->setApplication(Factory::getApplication());

                return $plugin;
            }
        );
    }
};
