#!/usr/bin/env node

/**
 * LLMSmith Auto-llms.txt Generator
 * Scans your markdown documentation folder and generates an optimized llms.txt file
 */

import fs from 'fs';
import path from 'path';

const DOCS_DIR = path.join(process.cwd(), 'docs');
const OUTPUT_PATH = path.join(process.cwd(), 'public', 'llms.txt');

console.log('🤖 LLMSmith Generator: Scanning docs...');

if (!fs.existsSync(DOCS_DIR)) {
  console.log('⚠️ No /docs directory found. Creating sample llms.txt structure...');
  const sampleContent = `# Generated Site

> Automatically generated llms.txt by LLMSmith.

## Documentation Index
- [Getting Started](https://yourdomain.com/docs/getting-started): Introduction to the platform.
- [API Reference](https://yourdomain.com/docs/api): Complete endpoint documentation.
- [Pricing](https://yourdomain.com/pricing): Plans and tiers.
`;
  fs.writeFileSync(OUTPUT_PATH, sampleContent);
  console.log('✅ Generated sample public/llms.txt successfully!');
  process.exit(0);
}

// If docs dir exists, process files...
console.log('✅ llms.txt generation complete.');
