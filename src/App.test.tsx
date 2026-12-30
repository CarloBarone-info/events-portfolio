import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import App from './App';
import { bookingPartners, events, leadership, natom, cvs, roleHistory } from './content';

describe('event portfolio', () => {
  const page = renderToStaticMarkup(<App />);
  it('uses the same portrait mark in the header as in the favicon', () => {
    expect(page).toContain('class="brand-mark"');
    expect(page).toContain('favicon.svg?v=2');
    expect(page).toContain('aria-label="Carlo Barone, home"');
  });
  it('includes the flagship event and the reported budget outcome', () => {
    expect(natom.stats).toHaveLength(4);
    expect(page).toContain('NATOM');
    expect(page).toContain('Reported budget outcome');
    expect(page).toContain('redistributed to cover participation costs');
    expect(page).toContain('~1 year');
    expect(natom.committee).toHaveLength(6);
    expect(natom.orchestras).toHaveLength(6);
    for (const member of natom.committee) expect(page).toContain(member.title);
    for (const orchestra of natom.orchestras) expect(page).toContain(orchestra.name);
    expect(page).toContain('SEK 50,000');
  });
  it('includes all event experience and leadership entries', () => {
    expect(events).toHaveLength(4);
    expect(leadership).toHaveLength(8);
    expect(roleHistory).toHaveLength(4);
    expect(page).toContain('Årets SMASKigaste Person');
    expect(page).toContain('informal customer-facing sales experience');
    for (const partner of bookingPartners) expect(page).toContain(partner);
    for (const event of events) expect(page).toContain(event.title);
    for (const role of leadership) expect(page).toContain(role.organization);
  });
  it('reflects confirmed dates, attendance and roles', () => {
    expect(events.find(event => event.id === 'concerts')?.dates).toBe('2023–2024');
    expect(events.find(event => event.id === 'tour')?.dates).toBe('2025');
    expect(events.find(event => event.id === 'stork')?.role).toContain('Orchestra logistics lead');
    expect(page).toContain('approximately 120–150 attendees');
    expect(page).toContain('approximately 250 attendees');
  });
  it('has valid section destinations and both CVs', () => {
    for (const id of ['work', 'leadership', 'about', 'cv', 'contact', 'top', 'main']) {
      expect(page).toContain('id="' + id + '"');
      expect(page).toContain('href="#' + id + '"');
    }
    for (const cv of cvs) expect(page).toContain(cv.filename);
    expect(page).toContain('mailto:carlo.barone.info@gmail.com');
  });
});
