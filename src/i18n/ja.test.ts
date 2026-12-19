import { describe, expect, it } from 'vitest';
import { ja } from './ja';

describe('fixedPage.updated', () => {
	it('API の updated_at を、日本の日付で出す', () => {
		expect(ja.fixedPage.updated('2026-12-19T12:00:00+09:00')).toBe('最終更新日: 2026年12月19日');
		// UTC で返ってきても、日本では翌日になっている時刻は翌日にする
		expect(ja.fixedPage.updated('2026-12-18T15:30:00Z')).toBe('最終更新日: 2026年12月19日');
	});

	it('読めない値は空にする(「Invalid Date」を出さない)', () => {
		expect(ja.fixedPage.updated('')).toBe('');
	});
});

describe('非公式である旨', () => {
	it('指定の文言のまま出す', () => {
		expect(ja.common.unofficial).toBe('このアプリは非公式です。デジタル庁・e-Gov・日本年金機構などの行政機関とは関係ありません。');
	});
});
