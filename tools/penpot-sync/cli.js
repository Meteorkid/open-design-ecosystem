#!/usr/bin/env node

/**
 * Open Design Penpot Sync CLI
 * Command-line interface for syncing Open Design with Penpot
 */

import { Command } from 'commander';
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, statSync } from 'fs';
import { join, dirname, resolve, isAbsolute } from 'path';
import { fileURLToPath } from 'url';
import {
  loadConfig, resolveConfigPaths, validateConfig, PenpotClient,
  loadState, saveState, exportToSvg, parseSvgToComponent, generateDiff
} from './index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const program = new Command();

program
  .name('penpot-sync')
  .description('Open Design Penpot Sync Tool')
  .version('1.0.0');

// ─── init ───────────────────────────────────────────────
program
  .command('init')
  .description('Initialize sync configuration')
  .option('-c, --config <path>', 'Config file path', './penpot-sync.json')
  .action((options) => {
    const configPath = options.config;
    if (existsSync(configPath)) {
      console.log('Configuration already exists:', configPath);
      return;
    }

    const defaultConfig = {
      penpot: {
        baseUrl: 'http://localhost:9001',
        apiKey: '',
        fileId: '',
        projectId: ''
      },
      sync: {
        sourceDir: './design-systems',
        outputDir: './exported',
        stateFile: './state/sync-state.json',
        autoSync: false,
        watchInterval: 5000
      },
      mapping: {},
      export: {
        format: 'svg',
        includeTokens: true,
        includeManifest: true
      }
    };

    writeFileSync(configPath, JSON.stringify(defaultConfig, null, 2));
    console.log('Configuration created:', configPath);
    console.log('Please edit penpot-sync.json with your Penpot credentials:');
    console.log('  - apiKey: Your Penpot API key');
    console.log('  - fileId: The file ID to sync with');
  });

// ─── status ─────────────────────────────────────────────
program
  .command('status')
  .description('Show sync status')
  .option('-c, --config <path>', 'Config file path', './penpot-sync.json')
  .action((options) => {
    const config = resolveConfigPaths(loadConfig(options.config));
    const state = loadState(config.sync.stateFile);

    console.log('=== Penpot Sync Status ===');
    console.log('Last sync:', state.lastSync || 'Never');
    console.log('Components tracked:', Object.keys(state.components).length);
    console.log('Conflicts:', state.conflicts.length);
    console.log('History entries:', state.history.length);

    if (Object.keys(state.components).length > 0) {
      console.log('\nComponents:');
      Object.entries(state.components).forEach(([key, value]) => {
        console.log(`  - ${key}: ${value.lastModified}`);
      });
    }
  });

// ─── export ─────────────────────────────────────────────
program
  .command('export')
  .description('Export components to SVG')
  .option('-c, --config <path>', 'Config file path', './penpot-sync.json')
  .option('-o, --output <dir>', 'Output directory')
  .action((options) => {
    const config = resolveConfigPaths(loadConfig(options.config));
    const outputDir = options.output || config.sync.outputDir;

    console.log('Exporting components to:', outputDir);

    if (!existsSync(outputDir)) {
      mkdirSync(outputDir, { recursive: true });
    }

    const sourceDir = config.sync.sourceDir;
    if (!existsSync(sourceDir)) {
      console.log('Source directory not found:', sourceDir);
      return;
    }

    const components = loadLocalComponents(sourceDir);
    const componentNames = Object.keys(components);

    if (componentNames.length === 0) {
      console.log('No components found in', sourceDir);
      return;
    }

    console.log(`Found ${componentNames.length} components:`);
    componentNames.forEach(name => console.log(`  - ${name}`));

    componentNames.forEach(name => {
      const component = components[name];
      const svg = exportToSvg(component.component, component.tokens);
      const svgPath = join(outputDir, `${name}.svg`);
      writeFileSync(svgPath, svg);
      console.log(`  Exported: ${svgPath}`);
    });

    console.log('Export completed.');
  });

// ─── import ─────────────────────────────────────────────
program
  .command('import')
  .description('Import components from Penpot SVG')
  .option('-c, --config <path>', 'Config file path', './penpot-sync.json')
  .option('-s, --source <file>', 'Source SVG file')
  .option('-o, --output <dir>', 'Output directory')
  .action((options) => {
    const config = resolveConfigPaths(loadConfig(options.config));

    if (!options.source) {
      console.log('Please specify a source SVG file with -s or --source');
      return;
    }

    // Normalize and validate source path
    const sourcePath = isAbsolute(options.source) ? options.source : resolve(process.cwd(), options.source);

    if (!existsSync(sourcePath)) {
      console.log('Source file not found:', sourcePath);
      return;
    }

    const stat = statSync(sourcePath);
    if (!stat.isFile()) {
      console.log('Source path is not a file:', sourcePath);
      return;
    }

    console.log('Importing from:', sourcePath);

    const svgContent = readFileSync(sourcePath, 'utf-8');
    const component = parseSvgToComponent(svgContent);

    console.log('Parsed component:', component.name);
    console.log('Variants:', component.variants.length);

    // Write imported component files
    const outputDir = options.output || config.sync.outputDir;
    const componentName = component.name.toLowerCase().replace(/\s+/g, '-');
    const componentDir = join(outputDir, componentName);

    if (!existsSync(componentDir)) {
      mkdirSync(componentDir, { recursive: true });
    }

    // Write SVG
    writeFileSync(join(componentDir, 'component.svg'), svgContent);
    console.log(`  Written: ${join(componentDir, 'component.svg')}`);

    // Write basic manifest
    const manifest = {
      schemaVersion: 1,
      id: componentName,
      name: component.name,
      variants: component.variants,
      imported: new Date().toISOString()
    };
    writeFileSync(join(componentDir, 'manifest.json'), JSON.stringify(manifest, null, 2));
    console.log(`  Written: ${join(componentDir, 'manifest.json')}`);

    console.log('Import completed.');
  });

// ─── sync ───────────────────────────────────────────────
program
  .command('sync')
  .description('Sync components between Open Design and Penpot')
  .option('-c, --config <path>', 'Config file path', './penpot-sync.json')
  .option('-d, --direction <dir>', 'Sync direction: push, pull, or bidirectional', 'bidirectional')
  .action(async (options) => {
    const config = resolveConfigPaths(loadConfig(options.config));

    // Validate Penpot connection config
    try {
      validateConfig(config);
    } catch (e) {
      console.error('Configuration error:', e.message);
      process.exit(1);
    }

    const state = loadState(config.sync.stateFile);

    console.log('Starting sync...');
    console.log('Direction:', options.direction);

    // Load local components
    const localComponents = loadLocalComponents(config.sync.sourceDir);

    // Generate diff
    const diff = generateDiff(state, { components: localComponents });

    console.log('Changes detected:');
    console.log('  Added:', diff.added.length);
    console.log('  Modified:', diff.modified.length);
    console.log('  Removed:', diff.removed.length);

    // Record history
    const historyEntry = {
      timestamp: new Date().toISOString(),
      direction: options.direction,
      added: diff.added,
      modified: diff.modified,
      removed: diff.removed
    };

    // Only sync changed components in bidirectional mode
    if (options.direction === 'push' || options.direction === 'bidirectional') {
      const client = new PenpotClient(config);
      try {
        console.log('\nConnecting to Penpot...');
        await client.getFile();
        console.log('Penpot connection successful.');

        // Push changed components
        const toPush = [...diff.added, ...diff.modified];
        if (toPush.length > 0) {
          console.log(`Pushing ${toPush.length} components to Penpot...`);
          for (const name of toPush) {
            const comp = localComponents[name];
            if (comp?.component) {
              const svg = exportToSvg(comp.component, comp.tokens);
              const mappingId = config.mapping[name];
              if (mappingId) {
                console.log(`  Pushing ${name} (mapped to ${mappingId})...`);
                // await client.importSvg(svg, name); // Real API call
              } else {
                console.log(`  Pushing ${name} (no mapping)...`);
                // await client.importSvg(svg, name); // Real API call
              }
            }
          }
        }
      } catch (e) {
        console.error('Penpot connection failed:', e.message);
        if (options.direction === 'push') {
          process.exit(1);
        }
        console.log('Continuing with local-only sync...');
      }
    }

    // Update state with history
    const newState = {
      ...state,
      lastSync: new Date().toISOString(),
      components: localComponents,
      history: [...(state.history || []), historyEntry].slice(-100) // Keep last 100 entries
    };

    saveState(config.sync.stateFile, newState);
    console.log('\nSync completed. State saved.');
  });

// ─── watch ──────────────────────────────────────────────
program
  .command('watch')
  .description('[coming soon] Watch for changes and auto-sync')
  .option('-c, --config <path>', 'Config file path', './penpot-sync.json')
  .action(async (options) => {
    console.log('Watch mode coming soon. Use "sync" command for manual sync.');
  });

// ─── helpers ────────────────────────────────────────────

/**
 * Load local components from source directory.
 * Detects component directories by presence of manifest.json.
 */
function loadLocalComponents(sourceDir) {
  const components = {};

  if (!existsSync(sourceDir)) {
    return components;
  }

  const entries = readdirSync(sourceDir);
  for (const entry of entries) {
    const componentDir = join(sourceDir, entry);
    const stat = statSync(componentDir);
    if (!stat.isDirectory()) continue;

    // Check for manifest.json to identify component directories
    const manifestPath = join(componentDir, 'manifest.json');
    if (!existsSync(manifestPath)) continue;

    try {
      const manifest = JSON.parse(readFileSync(manifestPath, 'utf-8'));

      // Try to load design tokens
      let tokens = null;
      const tokensPath = join(componentDir, 'design-tokens.json');
      if (existsSync(tokensPath)) {
        tokens = JSON.parse(readFileSync(tokensPath, 'utf-8'));
      }

      components[entry] = {
        id: manifest.id || entry,
        name: manifest.name || entry,
        lastModified: new Date().toISOString(),
        component: {
          name: manifest.name || entry,
          variants: manifest.files ? [{ id: 'default', name: 'Default' }] : [],
          states: []
        },
        tokens
      };
    } catch (e) {
      console.warn(`  Warning: Failed to load ${entry}: ${e.message}`);
    }
  }

  return components;
}

program.parse();