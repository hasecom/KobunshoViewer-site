import type { IconName } from '@/components/Icon';

/** 画面の写真(public/assets/screens/{name}.webp)。1320×2868 の iPhone の画面そのまま */
export type ScreenName = 'start' | 'kagami' | 'notice' | 'csv';

/** 比べる表の1マス: true は使える、false は使えない、文字はそのまま出す(「通算 3 件まで」など) */
export type PlanCell = boolean | string;

type Meta = { title: string; description: string };

/** 分類ごとに行で並べる欄(「できること」「できないこと・制限」) */
export type SpecSection = {
	title: string;
	lead: string;
	groups: { title: string; items: string[] }[];
};

/**
 * 文言。ページの部品は文言を持たず、ここから受け取る。
 * サイトに書く機能・制限・料金は、アプリの docs/features.md に合わせる(書いていないことを書かない)
 */
export type Dict = {
	/** アプリの名前(上の帯のロゴ) */
	appName: string;
	meta: { home: Meta; help: Meta; privacy: Meta };
	common: {
		home: string;
		help: string;
		privacy: string;
		contact: string;
		navLabel: string;
		storeBadgeAlt: string;
		/** App Store の ID がまだ無いあいだ、バッジの代わりに出す */
		storeSoon: string;
		/** 非公式である旨。最初の画面と、どのページでも一番下に出す */
		unofficial: string;
		/** 一番下の行(対応機種) */
		footnote: string;
	};
	hero: {
		/** 1句ずつ行を変えるので、句ごとに分ける */
		title: string[];
		lead: string;
		availability: string;
		pagerLabel: string;
		/** iPhone の枠の中で送る画面と、その下に出す説明 */
		pager: { screen: ScreenName; caption: string }[];
	};
	features: {
		title: string;
		lead: string;
		groups: { icon: IconName; title: string; items: string[] }[];
	};
	/** 使い方の流れ。番号を付けて順に並べる */
	steps: {
		title: string;
		lead: string;
		items: { title: string; body: string }[];
	};
	gallery: {
		title: string;
		lead: string;
		screens: { screen: ScreenName; caption: string }[];
	};
	plans: {
		title: string;
		lead: string;
		free: { name: string; price: string; tagline: string; items: string[] };
		/** 金額は書かない(App Store に表示されるもの)。price には「買い切り」とだけ出す */
		premium: { name: string; price: string; note: string; tagline: string; items: string[] };
		/** 無料版と正式版を1行ずつ比べる表。yes・no は印の読み上げ */
		compare: { title: string; yes: string; no: string; rows: { label: string; free: PlanCell; premium: PlanCell }[] };
		/** 表の下の断り書き(「通算」の数え方) */
		notes: string[];
		/** 一番下の App Store のバッジに添える一言 */
		cta: string;
	};
	spec: SpecSection;
	limits: SpecSection;
	help: {
		title: string;
		lead: string;
		searchLabel: string;
		searchPlaceholder: string;
		tocLabel: string;
		failed: string;
		/** 記事がまだ1件も無いとき */
		empty: string;
		none: (query: string) => string;
		count: (n: number) => string;
	};
	/** API から読む固定ページ(プライバシーポリシーなど)。題名と本文は API のものを出す */
	fixedPage: {
		/** 最終更新日。API の updated_at(ISO 8601)を受け取る。読めない値なら空 */
		updated: (iso: string) => string;
		failed: (pageName: string) => string;
		reload: string;
	};
};
