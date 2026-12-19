/** haseth-api の公開 API(GET /api/public/fixed-pages/{service}/{slug}?lang_code=)が返すもの。CMS「固定ページ」で書く */
export type FixedPage = {
	service: string;
	slug: string;
	lang_code: string;
	title: string;
	/** Markdown(CMS で書いたもの) */
	body: string;
	/** ISO 8601(例: 2026-12-19T12:00:00+09:00) */
	updated_at: string | null;
};

/** haseth-api はどの応答も result で包む */
export type FixedPageResponse = { result: FixedPage };
