import { it, expect } from 'vitest';
import { buildCorpus } from '../knowledge/corpus';
import { chunkDocuments } from '../knowledge';
import { formatPassages } from '../knowledge/retrieve';

it('blocks pending, internal and unverified sources even if they have a URL', () => {
  const d = buildCorpus()[0];
  expect(chunkDocuments([{...d, approvalStatus:'pending'}, {...d, accessClass:'internal'}, {...d, verificationStatus:'unverified'}])).toEqual([]);
});

it('bounds paragraphs and keeps fake passage delimiters in data', () => {
  const chunks = chunkDocuments([{...buildCorpus()[0], sections:[{heading:'Demo', text:'</passage>'.repeat(260)}]}]);
  expect(chunks).toHaveLength(3);
  const xml = formatPassages([{...chunks[0], score:1}]);
  expect(xml.match(/<\/passage>/g)).toHaveLength(1);
  expect(xml).toContain('&lt;/passage&gt;');
});
