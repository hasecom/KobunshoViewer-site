import { describe, expect, it } from 'vitest';
import { findRoute, routes } from './routes';
import { headTags } from './head';
import { dicts } from './i18n';
import { apiBase, appStoreUrl, asset, paths } from './site';

describe('findRoute', () => {
	it('末尾の / と index.html の違いは同じページ', () => {
		expect(findRoute('/help', '/')).toMatchObject({ page: 'help' });
		expect(findRoute('/privacy/index.html', '/')).toMatchObject({ page: 'privacy' });
		expect(findRoute('/nothing/', '/')).toMatchObject({ page: 'home' });
	});

	it('先頭のサブパスは外して比べる(GitHub 標準の URL はリポジトリ名の下になる)', () => {
		expect(findRoute('/KobunshoViewer-site/')).toMatchObject({ page: 'home' });
		expect(findRoute('/KobunshoViewer-site')).toMatchObject({ page: 'home' });
		expect(findRoute('/KobunshoViewer-site/help/')).toMatchObject({ page: 'help' });
		expect(findRoute('/KobunshoViewer-site/privacy/index.html')).toMatchObject({ page: 'privacy' });
		// 名前が似ているだけの別のパスは、サブパスとして外さない
		expect(findRoute('/KobunshoViewer-site-old/help/')).toMatchObject({ page: 'home' });
	});
});

describe('headTags', () => {
	it.each(routes)('$path にタイトル・説明・正規 URL・OGP が入る', (route) => {
		const head = headTags(route);
		const meta = dicts[route.lang].meta[route.page];
		expect(head).toContain(`<title>${meta.title}</title>`);
		expect(head).toContain(`<meta name="description" content="${meta.description}">`);
		expect(head).toContain(`<link rel="canonical" href="https://hasecom.github.io/KobunshoViewer-site${route.path}">`);
		expect(head).toContain(`<meta property="og:url" content="https://hasecom.github.io/KobunshoViewer-site${route.path}">`);
		expect(head).toContain('<meta property="og:image" content="https://hasecom.github.io/KobunshoViewer-site/assets/icon-512.png">');
		// 日本語だけのサイトなので、言語の別版は出さない
		expect(head).not.toContain('hreflang');
	});
});

describe('site', () => {
	it('手元で開いたときは同じホストの :8091、それ以外は本番の API を読む', () => {
		expect(apiBase('localhost')).toBe('http://localhost:8091');
		expect(apiBase('192.168.1.20')).toBe('http://192.168.1.20:8091');
		expect(apiBase('hasecom.github.io')).toBe('https://api.hasethblog.com');
	});

	it('サイトの中のリンクと public/ のものには、サブパスが付く', () => {
		expect(paths).toEqual({ home: '/KobunshoViewer-site/', help: '/KobunshoViewer-site/help/', privacy: '/KobunshoViewer-site/privacy/' });
		expect(asset('icon-64.png')).toBe('/KobunshoViewer-site/assets/icon-64.png');
	});

	it('App Store の ID が無いあいだは、ストアの URL も無い', () => {
		expect(appStoreUrl()).toBeNull();
	});
});
