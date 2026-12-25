<?php

/**
 * @package     plg_system_littlemonster
 *
 * @copyright   (C) 2026 CBCRV LLC <https://www.cbx-configurator.com>
 * @license     GNU General Public License version 2 or later; see LICENSE.txt
 */

namespace Cbx\Plugin\System\Littlemonster\Extension;

use Joomla\CMS\Document\HtmlDocument;
use Joomla\CMS\Plugin\CMSPlugin;
use Joomla\Event\Event;
use Joomla\Event\SubscriberInterface;

// phpcs:disable PSR1.Files.SideEffects
\defined('_JEXEC') or die;
// phpcs:enable PSR1.Files.SideEffects

/**
 * Lets the little monster loose on the pages of the site. The script is part of the plugin: nothing is loaded from another server.
 */
class Littlemonster extends CMSPlugin implements SubscriberInterface
{
    protected $autoloadLanguage = true;

    public static function getSubscribedEvents(): array
    {
        return ['onBeforeCompileHead' => 'letLoose', 'onAfterRender' => 'credit'];
    }

    public function letLoose(Event $event): void
    {
        if (!$this->welcome()) {
            return;
        }
        $options = ['shy' => (bool) $this->params->get('shy', 0)];
        if (!$this->params->get('breaks', 1)) {
            $options['breaks'] = false;
        }
        foreach (['trampoline', 'except'] as $name) {
            $value = trim((string) $this->params->get($name, ''));
            if ($value !== '') {
                $options[$name] = $value;
            }
        }
        $assets = $this->getApplication()->getDocument()->getWebAssetManager();
        $assets->getRegistry()->addExtensionRegistryFile('plg_system_littlemonster');
        $assets->useScript('plg_system_littlemonster.monster')->addInlineScript(
            'addEventListener("load",()=>setTimeout(()=>LittleMonster.start(' . json_encode($options, JSON_HEX_TAG | JSON_HEX_AMP) . '),1500));',
            [],
            [],
            ['plg_system_littlemonster.monster']
        );
    }

    /**
     * A line at the end of the page that says where the monster comes from. Off until somebody switches it on.
     */
    public function credit(Event $event): void
    {
        if (!$this->params->get('credit', 0) || !$this->welcome()) {
            return;
        }
        $app  = $this->getApplication();
        $line = '<p class="little-monster-credit" style="text-align:center;font-size:13px"><a href="https://www.cbx-configurator.com/en/little-monster" rel="nofollow">'
            . htmlspecialchars($this->getApplication()->getLanguage()->_('PLG_SYSTEM_LITTLEMONSTER_CREDIT_LINE'), ENT_QUOTES, 'UTF-8') . '</a></p>';
        $body = (string) $app->getBody();
        $end  = strripos($body, '</body>');
        if ($end !== false) {
            $app->setBody(substr_replace($body, $line, $end, 0));
        }
    }

    /**
     * Only on pages for visitors, never where they sign in or edit, nor below the menu items it is kept from.
     */
    protected function welcome(): bool
    {
        $app = $this->getApplication();
        if (!$app->isClient('site') || !$app->getDocument() instanceof HtmlDocument) {
            return false;
        }
        $input = $app->getInput();
        if ($input->getCmd('option') === 'com_users' || $input->getCmd('tmpl') === 'component' || $input->getCmd('layout') === 'edit') {
            return false;
        }
        $active = $app->getMenu()->getActive();

        return !$active || !\in_array((int) $active->id, array_map('intval', (array) $this->params->get('menus', [])), true);
    }
}
