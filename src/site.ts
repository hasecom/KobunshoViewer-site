/** サイト全体で使う値。URL や ID はここだけで持つ */

/** 日本語だけのサイト。haseth-api の lang_code に渡すために型として残す */
export type Lang = 'ja';

/**
 * サイトを置く場所(サブパス)。前後に / が付く('/KobunshoViewer-site/'。独自ドメインなら '/')。
 * 値は vite.config.ts の base だけで持ち、ここでは受け取るだけ
 */
export const BASE = import.meta.env.BASE_URL;

/** サイトを出しているホスト(GitHub 標準の URL)。API を読むときの Origin もこれになる */
const SITE_ORIGIN = 'https://hasecom.github.io';

/** サイトのトップの URL(末尾の / なし)。canonical・OGP に使う */
export const SITE_URL = SITE_ORIGIN + BASE.replace(/\/$/, '');

/** public/ に置いたもの(アイコン・画面の写真など)の URL。サブパスを付けるので、部品に '/assets/…' と直接書かない */
export const asset = (path: string) => `${BASE}assets/${path}`;

/** haseth-api でのこのアプリの名前(ヘルプ・固定ページの URL に入る) */
export const SERVICE = 'kobunshoviewer';

/**
 * App Store の ID(`id` から始まる。例: 'id1234567890')。
 * アプリを公開するまでは null にしておき、バッジの代わりに「近日公開」を出す。ID を入れるとバッジとリンクに変わる。
 * (`null as …` と書くのは、型が null だけに狭まって、ID を入れたときの分岐が型の上で消えないようにするため)
 */
export const APP_STORE_ID = null as string | null;

/** 日本のストアのページ。まだ公開していなければ null */
export const appStoreUrl = () => (APP_STORE_ID ? `https://apps.apple.com/jp/app/${APP_STORE_ID}` : null);

/**
 * お問い合わせは it.hasethblog.com のフォームへ送る。
 * 静的なサイトは問い合わせ API のキーを隠して持てないので、このサイトにはフォームを置かない
 */
export const contactUrl = (lang: Lang) => `https://it.hasethblog.com/${lang}/contact?topic=${SERVICE}`;

/** このサイトの中のリンク先(サブパス付き)。部品に '/help/' と直接書かない */
export const paths = {
	home: BASE,
	help: `${BASE}help/`,
	privacy: `${BASE}privacy/`,
} as const;

/**
 * ヘルプと固定ページ(プライバシーポリシーなど)を読む haseth-api。
 * 手元(localhost や LAN の IP)で開いたときは、同じホストで動かしているローカルの API(:8091)を読む
 */
export const apiBase = (hostname: string) => {
	const local = ['localhost', '127.0.0.1'].includes(hostname) || /^(192\.168|10)\./.test(hostname);
	return local ? `http://${hostname}:8091` : 'https://api.hasethblog.com';
};
