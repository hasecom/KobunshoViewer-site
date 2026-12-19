import { useEffect, useState } from 'react';
import type { Lang } from '@/site';
import { fetchFixedPage, type FixedPageSlug } from './api';
import type { FixedPage } from './types';

export type FixedPageState =
	| { status: 'loading' }
	| { status: 'ready'; page: FixedPage }
	| { status: 'failed' };

/** 固定ページを読む。reload は、読めなかったときにもう一度読む(再読み込みのボタン) */
export const useFixedPage = (slug: FixedPageSlug, lang: Lang) => {
	const [state, setState] = useState<FixedPageState>({ status: 'loading' });
	// 読み直すたびに数を進めて、下の読み込みをやり直す
	const [attempt, setAttempt] = useState(0);

	useEffect(() => {
		const ctrl = new AbortController();
		fetchFixedPage(slug, lang, ctrl.signal)
			.then((page) => setState({ status: 'ready', page }))
			.catch(() => { if (!ctrl.signal.aborted) setState({ status: 'failed' }); });
		return () => ctrl.abort();
	}, [slug, lang, attempt]);

	const reload = () => {
		setState({ status: 'loading' });
		setAttempt((n) => n + 1);
	};

	return { state, reload };
};
