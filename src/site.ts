/** サイト全体で使う値。URL や ID はここだけで持つ */

/** 日本語だけのサイト。haseth-api の lang_code に渡すために型として残す */
export type Lang = 'ja';

export const SITE_URL = 'https://kobunshoviewer.hasethblog.com';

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

/** このサイトの中のパス */
export const paths = {
	home: '/',
	help: '/help/',
	privacy: '/privacy/',
} as const;

/**
 * ヘルプと固定ページ(プライバシーポリシーなど)を読む haseth-api。
 * 手元(localhost や LAN の IP)で開いたときは、同じホストで動かしているローカルの API(:8091)を読む
 */
export const apiBase = (hostname: string) => {
	const local = ['localhost', '127.0.0.1'].includes(hostname) || /^(192\.168|10)\./.test(hostname);
	return local ? `http://${hostname}:8091` : 'https://api.hasethblog.com';
};
