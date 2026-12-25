// Builds dist/ and everything that carries a copy of it: the WordPress plugin, the Joomla plugin and the Chrome extension.
import { build } from 'esbuild';
import { cpSync, existsSync, mkdirSync, readFileSync } from 'node:fs';

const { version } = JSON.parse(readFileSync('package.json', 'utf8'));
const common = {
    entryPoints: ['src/index.js'],
    bundle: true,
    format: 'iife',
    target: 'es2021',
    charset: 'utf8',
    loader: { '.css': 'text' },
    define: { __VERSION__: JSON.stringify(version) },
    banner: { js: `/*! Little Monster ${version} | MIT | https://github.com/rovexo/little-monster */` },
};
await build({ ...common, outfile: 'dist/little-monster.js' });
await build({ ...common, minify: true, outfile: 'dist/little-monster.min.js' });

for (const folder of ['wordpress/little-monster/assets', 'joomla/plg_system_littlemonster/media/js', 'chrome']) {
    if (existsSync(folder.split('/')[0])) {
        mkdirSync(folder, { recursive: true });
        cpSync('dist/little-monster.min.js', `${folder}/little-monster.min.js`);
    }
}
console.log(`Little Monster ${version}: ${(readFileSync('dist/little-monster.min.js').length / 1024).toFixed(0)} KB`);
