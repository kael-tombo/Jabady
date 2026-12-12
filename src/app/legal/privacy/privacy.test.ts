import { afterEach, describe, expect, it, vi } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import PrivacyPage from './page';

/** Audit item C12: the privacy policy must describe the assistant, its model provider and its real retention. */
describe('privacy policy', () => {
  afterEach(() => vi.unstubAllEnvs());
  const html = () => renderToStaticMarkup(createElement(PrivacyPage));

  it('describes the assistant, Anthropic, consent and deletion', () => {
    const text = html();
    expect(text).toContain('Jabady AI');
    expect(text).toContain('Anthropic');
    expect(text).toContain('Delete my conversation');
    expect(text).toContain('kept separately'); // deleting a conversation does not delete a consented lead
    expect(text).toMatch(/only after you agree/);
  });

  it('states the retention period the retention job enforces', () => {
    vi.stubEnv('CONCIERGE_RETENTION_DAYS', '30');
    expect(html()).toContain('deleted automatically 30 days after they start');
  });
});
