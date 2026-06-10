# Open Design Penpot Sync

Bidirectional sync tool between Open Design components and Penpot.

## Features

- Export Open Design components to SVG for Penpot
- Import Penpot components to Open Design format
- Bidirectional sync with conflict detection
- Watch mode for automatic sync
- State management for tracking changes

## Installation

```bash
cd tools/penpot-sync
npm install
```

## Configuration

1. Copy the example configuration:
   ```bash
   cp config.example.json penpot-sync.json
   ```

2. Edit `penpot-sync.json` with your Penpot credentials:
   ```json
   {
     "penpot": {
       "baseUrl": "http://localhost:9001",
       "apiKey": "your-api-key",
       "fileId": "your-file-id"
     }
   }
   ```

## Usage

### Initialize

```bash
node cli.js init
```

### Check Status

```bash
node cli.js status
```

### Export Components

```bash
node cli.js export
```

### Import Components

```bash
node cli.js import -s ./exported/component.svg
```

### Sync

```bash
# Bidirectional sync
node cli.js sync

# Push to Penpot
node cli.js sync -d push

# Pull from Penpot
node cli.js sync -d pull
```

### Watch Mode

```bash
node cli.js watch
```

## Architecture

### Files

- `cli.js` - Command-line interface
- `index.js` - Core sync logic
- `config.example.json` - Example configuration
- `README.md` - This file

### State Management

Sync state is stored in `state/sync-state.json`:

```json
{
  "lastSync": "2026-06-09T12:00:00Z",
  "components": {
    "shadcn-button": {
      "lastModified": "2026-06-09T12:00:00Z",
      "penpotId": "component-id"
    }
  },
  "conflicts": [],
  "history": []
}
```

## Integration with Open Design

This tool integrates with the Open Design ecosystem:

- Reads component definitions from `design-systems/`
- Uses design tokens from `tokens.css` and `design-tokens.json`
- Exports to SVG format compatible with Penpot
- Maintains bidirectional sync state

## Future Enhancements

- [ ] Real-time sync via WebSocket
- [ ] Conflict resolution UI
- [ ] Batch import/export
- [ ] Component versioning
- [ ] Preview generation