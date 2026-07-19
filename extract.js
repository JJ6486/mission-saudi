import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Read the missions file and do a rough parse (since we can't easily import TS directly without ts-node setup in this script)
const content = readFileSync('./src/data/missions.ts', 'utf-8');

// We'll just extract the json-like structure using regex or eval
// Since it's standard JS, let's just strip the imports/exports and eval it.
let script = content.replace(/import.*?;/g, '').replace(/export const mockMissions: Mission\[\] = /g, 'const mockMissions = ').replace(/export const missionCategories.*/s, '');
script += '\nconsole.log(JSON.stringify(mockMissions));';

writeFileSync('./temp_extract.js', script);
