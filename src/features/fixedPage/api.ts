import { SERVICE, apiBase, type Lang } from '@/site';
import type { FixedPage, FixedPageResponse } from './types';

/** 固定ページの名前(CMS の「ページ名」)。足すときはここに足す(将来の利用規約は 'terms') */
export type FixedPageSlug = 'privacy';

/** 公開しているページだけが返る。無い・公開していないときは 404 で、読めなかったものとして扱う */
export const fetchFixedPage = async (slug: FixedPageSlug, lang: Lang, signal?: AbortSignal): Promise<FixedPage> => {
	const res = await fetch(`${apiBase(location.hostname)}/api/public/fixed-pages/${SERVICE}/${slug}?lang_code=${lang}`, {
		headers: { Accept: 'application/json' },
		signal,
	});
	if (!res.ok) throw new Error(`fixed page api: ${res.status}`);
	const json = (await res.json()) as FixedPageResponse;
	return json.result;
};
