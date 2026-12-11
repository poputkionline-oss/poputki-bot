import test from 'node:test';
import assert from 'node:assert/strict';
import { trackRepeat, normalizeForRepeat } from '../api/bot.js';

test('4th identical message in a row exceeds the limit', () => {
  const t = 'РАБОТА нужны надежные ребята!';
  assert.equal(trackRepeat(1, 10, t, 1).count, 1);
  assert.equal(trackRepeat(1, 10, t + ' ', 2).count, 2);
  assert.equal(trackRepeat(1, 10, t.toUpperCase(), 3).count, 3);
  const r = trackRepeat(1, 10, t, 4);
  assert.equal(r.count, 4);
  assert.deepEqual(r.messageIds, [1, 2, 3, 4]);
});

test('different message resets the streak; users are independent', () => {
  trackRepeat(2, 5, 'одна и та же реклама', 1);
  trackRepeat(2, 5, 'одна и та же реклама', 2);
  assert.equal(trackRepeat(2, 5, 'совсем другое сообщение', 3).count, 1);
  assert.equal(trackRepeat(2, 6, 'совсем другое сообщение', 4).count, 1);
});

test('normalize ignores case and punctuation', () => {
  assert.equal(normalizeForRepeat('Привет, Мир!'), normalizeForRepeat('привет мир'));
});
