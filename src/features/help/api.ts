import { SERVICE, apiBase, type Lang } from '@/site';
import type { HelpCategory, HelpResponse } from './types';

/** 公開している記事だけが返る。記事のないカテゴリは返らない(記事がまだ1件も無ければ空) */
export const fetchHelp = async (lang: Lang, signal?: AbortSignal): Promise<HelpCategory[]> => {
	const res = await fetch(`${apiBase(location.hostname)}/api/public/app-help/${SERVICE}?lang_code=${lang}`, {
		headers: { Accept: 'application/json' },
		signal,
	});
	if (!res.ok) throw new Error(`help api: ${res.status}`);
	const json = (await res.json()) as HelpResponse;
	return json.result.categories;
};

/** 記事へのリンク(#カテゴリ--記事)。サイト・CMS・MCP で同じ形を使う */
export const articleAnchor = (categorySlug: string, articleSlug: string) => `${categorySlug}--${articleSlug}`;
