import { describe, expect, it } from 'vitest';
import { addProfile, choosePerson, currentProfile } from '../lib/profiles';
import { getGoals, recordActivity } from './store';

describe('recordActivity', () => {
  it('says once a day that the goals were just finished, for each student separately', () => {
    addProfile({ name: 'One', avatar: 'sun', lang: 'en', grade: 4 });
    const first = currentProfile()!.id;
    expect(recordActivity({ skill: 'listening', items: 5 })).toBe(false);
    expect(recordActivity({ skill: 'writing', items: 5 })).toBe(false);
    expect(recordActivity({ skill: 'speaking', items: 4 })).toBe(false);
    expect(recordActivity({ skill: 'speaking' })).toBe(true);
    expect(recordActivity({ skill: 'speaking' })).toBe(false);

    addProfile({ name: 'Two', avatar: 'tree', lang: 'es', grade: 4 });
    expect(getGoals().days).toEqual({});
    choosePerson(first);
    expect(Object.values(getGoals().days)[0].items.speaking).toBe(6);
  });
});
