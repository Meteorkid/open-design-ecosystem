/**
 * Open Design Penpot Sync
 * Bidirectional sync between Open Design components and Penpot
 */

import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { join, dirname, resolve } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * Deep merge two objects (recursive)
 */
function deepMerge(target, source) {
  const result = { ...target };
  for (const key of Object.keys(source)) {
    if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
      result[key] = deepMerge(result[key] || {}, source[key]);
    } else {
      result[key] = source[key];
    }
  }
  return result;
}

/**
 * Load configuration
 */
export function loadConfig(configPath) {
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

  if (configPath && existsSync(configPath)) {
    const userConfig = JSON.parse(readFileSync(configPath, 'utf-8'));
    return deepMerge(defaultConfig, userConfig);
  }

  return defaultConfig;
}

/**
 * Resolve relative paths in config to absolute paths (relative to CWD)
 */
export function resolveConfigPaths(config) {
  const resolved = { ...config };
  resolved.sync = { ...config.sync };
  if (!resolve(config.sync.sourceDir).startsWith('/')) {
    resolved.sync.sourceDir = resolve(config.sync.sourceDir);
  }
  if (!resolve(config.sync.outputDir).startsWith('/')) {
    resolved.sync.outputDir = resolve(config.sync.outputDir);
  }
  if (!resolve(config.sync.stateFile).startsWith('/')) {
    resolved.sync.stateFile = resolve(config.sync.stateFile);
  }
  return resolved;
}

/**
 * Validate required config fields for Penpot connection
 */
export function validateConfig(config) {
  const required = ['baseUrl', 'apiKey', 'fileId'];
  const missing = required.filter(key => !config.penpot?.[key]);
  if (missing.length > 0) {
    throw new Error(`Missing required Penpot config: ${missing.join(', ')}. Edit penpot-sync.json.`);
  }
}

/**
 * Penpot API client
 */
export class PenpotClient {
  constructor(config) {
    this.baseUrl = config.penpot.baseUrl.replace(/\/$/, '');
    this.apiKey = config.penpot.apiKey;
    this.fileId = config.penpot.fileId;
    this.projectId = config.penpot.projectId;
  }

  /**
   * Make authenticated request to Penpot API
   */
  async request(path, options = {}) {
    const url = `${this.baseUrl}/api/rpc/command/${path}`;
    const headers = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.apiKey}`,
      ...options.headers
    };

    const response = await fetch(url, {
      ...options,
      headers
    });

    if (!response.ok) {
      throw new Error(`Penpot API error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  /**
   * Get file details
   */
  async getFile() {
    return this.request('get-file', {
      method: 'POST',
      body: JSON.stringify({ id: this.fileId })
    });
  }

  /**
   * Get components from file
   */
  async getComponents() {
    const file = await this.getFile();
    return file?.components || {};
  }

  /**
   * Export page as SVG
   */
  async exportSvg(pageId) {
    return this.request('export', {
      method: 'POST',
      body: JSON.stringify({
        file_id: this.fileId,
        page_id: pageId,
        format: 'svg'
      })
    });
  }

  /**
   * Upload SVG to file
   */
  async importSvg(svgContent, name) {
    return this.request('import-binfile', {
      method: 'POST',
      body: JSON.stringify({
        file_id: this.fileId,
        content: svgContent,
        name
      })
    });
  }
}

/**
 * Load sync state
 */
export function loadState(statePath) {
  const defaultState = {
    lastSync: null,
    components: {},
    conflicts: [],
    history: []
  };

  if (statePath && existsSync(statePath)) {
    return JSON.parse(readFileSync(statePath, 'utf-8'));
  }

  return defaultState;
}

/**
 * Save sync state
 */
export function saveState(statePath, state) {
  const dir = dirname(statePath);
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
  }
  writeFileSync(statePath, JSON.stringify(state, null, 2));
}

/**
 * Escape XML special characters
 */
function escapeXml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Export component to SVG
 */
export function exportToSvg(component, tokens) {
  const { name, variants } = component;

  let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">\n`;
  svg += `  <defs>\n`;
  svg += `    <style>\n`;

  // Merge all tokens into a single :root block
  if (tokens) {
    svg += `      :root {\n`;
    const flattenTokens = (obj, prefix = '') => {
      for (const [key, value] of Object.entries(obj)) {
        const varName = prefix ? `${prefix}-${key}` : key;
        if (typeof value === 'object' && value !== null) {
          flattenTokens(value, varName);
        } else {
          svg += `        --${varName}: ${escapeXml(String(value))};\n`;
        }
      }
    };
    flattenTokens(tokens);
    svg += `      }\n`;
  }

  svg += `    </style>\n`;
  svg += `  </defs>\n`;
  svg += `  <title>${escapeXml(name)}</title>\n`;

  // Add component groups
  if (variants) {
    variants.forEach((variant, i) => {
      svg += `  <g id="${escapeXml(variant.id)}" transform="translate(0, ${i * 60})">\n`;
      svg += `    <text x="10" y="20" font-size="12">${escapeXml(variant.name)}</text>\n`;
      svg += `  </g>\n`;
    });
  }

  svg += `</svg>`;

  return svg;
}

/**
 * Parse SVG to component
 * NOTE: Simplified regex-based parser. Does not handle nested <g> tags.
 * For production use, consider fast-xml-parser or similar.
 */
export function parseSvgToComponent(svgContent) {
  const component = {
    name: '',
    variants: [],
    states: []
  };

  const titleMatch = svgContent.match(/<title>(.*?)<\/title>/);
  if (titleMatch) {
    component.name = titleMatch[1];
  }

  // Match top-level <g> tags only (non-nested)
  const groupMatches = svgContent.matchAll(/<g id="([^"]+)".*?>([\s\S]*?)<\/g>/g);
  for (const match of groupMatches) {
    component.variants.push({
      id: match[1],
      name: match[1]
    });
  }

  return component;
}

/**
 * Normalize object for stable comparison (sort keys recursively)
 */
function normalizeForCompare(obj) {
  if (obj === null || typeof obj !== 'object') return obj;
  if (Array.isArray(obj)) return obj.map(normalizeForCompare);
  const sorted = {};
  for (const key of Object.keys(obj).sort()) {
    sorted[key] = normalizeForCompare(obj[key]);
  }
  return sorted;
}

/**
 * Generate diff between two states
 */
export function generateDiff(oldState, newState) {
  const changes = {
    added: [],
    modified: [],
    removed: []
  };

  for (const [key, value] of Object.entries(newState.components || {})) {
    if (!oldState.components?.[key]) {
      changes.added.push(key);
    } else {
      const oldNormalized = JSON.stringify(normalizeForCompare(oldState.components[key]));
      const newNormalized = JSON.stringify(normalizeForCompare(value));
      if (oldNormalized !== newNormalized) {
        changes.modified.push(key);
      }
    }
  }

  for (const key of Object.keys(oldState.components || {})) {
    if (!newState.components?.[key]) {
      changes.removed.push(key);
    }
  }

  return changes;
}

export default {
  loadConfig,
  resolveConfigPaths,
  validateConfig,
  PenpotClient,
  loadState,
  saveState,
  exportToSvg,
  parseSvgToComponent,
  generateDiff
};