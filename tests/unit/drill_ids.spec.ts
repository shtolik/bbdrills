import { describe, it, expect } from 'vitest';
import manifest from '../../site/default_drills_with_meta.json';

// Drill ids are public: shared links (drill.html?id=) and the team portal's assignments store them.
// Never rename or remove one. A new drill may be added here together with the manifest.
const PUBLISHED_IDS = [
  'hip-airplane',
  'a-skip',
  'standing-hip-flexor',
  'pogo-jumps',
  'skier-jumps',
  'skater-jumps',
  'low-step-lunge',
  'bounds',
  'straight-leg-runs',
  'hill-sprints',
  'walking-lunges',
  'reverse-lunge',
  'renegade-row',
  'death-march',
  'z-press',
  'lateral-step-lunge',
  'elephant-walk',
  'scorpion',
  'situp-toe-touch',
  '90-90',
  'windshield-wipers',
  'worlds-best-stretch',
  'shoulder-airplane',
  'pike-pushup',
  'plank-rotations',
  'bear-crawl',
];

describe('drill ids', () => {
  const ids = (manifest as { id: string }[]).map(d => d.id);

  it('keeps every published id', () => {
    expect(PUBLISHED_IDS.filter(id => !ids.includes(id))).toEqual([]);
  });

  it('has no duplicate ids', () => {
    expect(new Set(ids).size).toBe(ids.length);
  });
});
