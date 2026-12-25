// Packs what people install into packages/: the WordPress plugin, the Joomla plugin with its update file, and the Chrome extension.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const { version } = JSON.parse(readFileSync('package.json', 'utf8'));
const said = {
    'WordPress plugin': readFileSync('wordpress/little-monster/little-monster.php', 'utf8').match(/Version:\s+(\S+)/)[1],
    'WordPress constant': readFileSync('wordpress/little-monster/little-monster.php', 'utf8').match(/VERSION = '([^']+)'/)[1],
    'WordPress readme': readFileSync('wordpress/little-monster/readme.txt', 'utf8').match(/Stable tag: (\S+)/)[1],
    'Joomla plugin': readFileSync('joomla/plg_system_littlemonster/littlemonster.xml', 'utf8').match(/<version>([^<]+)/)[1],
    'Joomla assets': JSON.parse(readFileSync('joomla/plg_system_littlemonster/media/joomla.asset.json', 'utf8')).version,
    'Chrome extension': JSON.parse(readFileSync('chrome/manifest.json', 'utf8')).version,
};
const wrong = Object.entries(said).filter(([, one]) => one !== version);
if (wrong.length) {
    console.error(`package.json says ${version}, but: ${wrong.map(([name, one]) => `${name} ${one}`).join(', ')}`);
    process.exit(1);
}
rmSync('packages', { recursive: true, force: true });
mkdirSync('packages');
const zip = (name, folder, what) => execFileSync('zip', ['-qrX', resolve('packages', name), what, '-x', '*.DS_Store'], { cwd: folder });
const joomla = `plg_system_littlemonster-${version}.zip`;
zip('little-monster-wordpress.zip', 'wordpress', 'little-monster'); // Without a version: the website links to the latest release by name.
zip(joomla, 'joomla/plg_system_littlemonster', '.');
zip('little-monster-chrome.zip', 'chrome', '.');

const sum = createHash('sha256').update(readFileSync(`packages/${joomla}`)).digest('hex');
writeFileSync('packages/plg_system_littlemonster.xml', `<?xml version="1.0" encoding="UTF-8"?>
<updates>
	<update>
		<name>System - Little Monster</name>
		<description>A little monster that lives on your website.</description>
		<element>littlemonster</element>
		<type>plugin</type>
		<folder>system</folder>
		<client>site</client>
		<version>${version}</version>
		<infourl title="Little Monster">https://www.cbx-configurator.com/en/little-monster/joomla</infourl>
		<downloads>
			<downloadurl type="full" format="zip">https://www.cbx-configurator.com/downloads/joomla/${joomla}?v=${sum.slice(0, 8)}.zip</downloadurl>
		</downloads>
		<sha256>${sum}</sha256>
		<tags>
			<tag>stable</tag>
		</tags>
		<maintainer>CBX Configurator</maintainer>
		<maintainerurl>https://www.cbx-configurator.com</maintainerurl>
		<targetplatform name="joomla" version="(5|6)\\.[0-9]+"/>
	</update>
</updates>
`);
console.log(`packages/ holds version ${version}`);
