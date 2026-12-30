import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import App from './App';
import { events, leadership, natom, cvs } from './content';

describe('event portfolio', () => {
  const page = renderToStaticMarkup(<App />);
  it('uses the same portrait mark in the header as in the favicon', () => {
    expect(page).toContain('class="brand-mark"');
    expect(page).toContain('favicon.svg?v=2');
    expect(page).toContain('aria-label="Carlo Barone, home"');
  });
  it('includes the flagship event and preserves the provisional outcome', () => {
    expect(natom.stats).toHaveLength(4);
    expect(page).toContain('NATOM');
    expect(page).toContain('accounts are still being finalized');
    expect(page).toContain('SEK 50,000');
  });
  it('includes all event experience and leadership entries', () => {
    expect(events).toHaveLength(4);
    expect(leadership).toHaveLength(5);
    for (const event of events) expect(page).toContain(event.title);
    for (const role of leadership) expect(page).toContain(role.organization);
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
