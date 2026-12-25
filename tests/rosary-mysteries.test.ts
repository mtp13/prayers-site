import { describe, expect, it } from 'vitest';
import { dayToMysterySet, getMysteryLabel, getMysterySteps, mysterySetOrder } from '../src/lib/rosary-mysteries';

describe('getMysterySteps', () => {
  it('gives every step of a set a unique slug', () => {
    for (const slug of mysterySetOrder) {
      const slugs = getMysterySteps(slug).map((step) => step.slug);
      expect(new Set(slugs).size).toBe(slugs.length);
    }
  });

  it('lists the Joyful Mysteries in the order they are prayed', () => {
    expect(getMysterySteps('joyful_mysteries').map((step) => step.slug)).toEqual([
      'opening',
      'annunciation',
      'visitation',
      'nativity',
      'presentation',
      'finding_in_the_temple',
      'conclusion',
    ]);
  });
});

describe('dayToMysterySet', () => {
  it('maps each day of the week (0 = Sunday) to its traditional set', () => {
    expect(dayToMysterySet).toEqual({
      0: 'glorious_mysteries',
      1: 'joyful_mysteries',
      2: 'sorrowful_mysteries',
      3: 'glorious_mysteries',
      4: 'luminous_mysteries',
      5: 'sorrowful_mysteries',
      6: 'joyful_mysteries',
    });
  });
});

describe('getMysteryLabel', () => {
  it('names the mystery by its position and set', () => {
    expect(getMysteryLabel('joyful_mysteries', 0)).toBe('First Joyful Mystery');
    expect(getMysteryLabel('sorrowful_mysteries', 2)).toBe('Third Sorrowful Mystery');
    expect(getMysteryLabel('glorious_mysteries', 1)).toBe('Second Glorious Mystery');
    expect(getMysteryLabel('luminous_mysteries', 3)).toBe('Fourth Luminous Mystery');
    expect(getMysteryLabel('luminous_mysteries', 4)).toBe('Fifth Luminous Mystery');
  });
});
