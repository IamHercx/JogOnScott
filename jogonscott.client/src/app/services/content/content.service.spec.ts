import { ContentService, daysUntilRace } from './content.service';

describe('ContentService', () => {
  it('separates upcoming, completed and draft content in descending archive order', () => {
    const content = new ContentService();
    expect(content.featuredRace?.slug).toBe('berlin-marathon-2027');
    expect(content.archiveYears.map((year) => year.label)).toEqual([
      '2025',
      '2024',
      '2023',
      'The beginning',
    ]);
    expect(content.archiveYears[0].races[0].name).toBe('Dundee Half Marathon');
    expect(content.archiveYears.flatMap((year) => year.races)).toHaveLength(18);
    expect(content.getRace('forfar-10k-unverified')).toBeUndefined();
  });

  it('preserves recorded activity data separately from verified finish times', () => {
    const content = new ContentService();
    const dnf = content.getRace('mhor-84-half-marathon-2025');
    expect(dnf?.status).toBe('dnf');
    expect(dnf?.stravaActivityTime).toBe('2:06:11');
    expect(dnf?.officialFinishTime).toBeUndefined();
    expect(content.getRace('manchester-marathon-2024')?.officialFinishTime).toBeUndefined();
  });
});

describe('daysUntilRace', () => {
  it('matches the handoff countdown and celebrates race day in Berlin local time', () => {
    expect(daysUntilRace('2027-09-26', 'Europe/Berlin', new Date('2026-12-20T12:00:00Z'))).toBe(
      280,
    );
    expect(daysUntilRace('2027-09-26', 'Europe/Berlin', new Date('2027-09-25T22:30:00Z'))).toBe(0);
    expect(daysUntilRace('2027-09-26', 'Europe/Berlin', new Date('2027-09-27T12:00:00Z'))).toBe(-1);
  });
});
