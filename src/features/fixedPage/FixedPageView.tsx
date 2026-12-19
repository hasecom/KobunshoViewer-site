import { useDict, useLang } from '@/i18n';
import { Markdown } from '@/components/MarkdownView';
import type { FixedPageSlug } from './api';
import { useFixedPage } from './useFixedPage';

const Skeleton = () => (
	<div className="skeleton" aria-hidden="true"><span /><span /><span /><span /></div>
);

type Props = {
	/** CMS の「ページ名」 */
	slug: FixedPageSlug;
	/** 読めるまで(と、読めなかったとき)に題名として出す名前。読めたら API の題名に替える */
	name: string;
};

/**
 * haseth-api の固定ページを1枚出す: 題名・最終更新日・本文(Markdown)。
 * slug を替えれば、別の固定ページ(利用規約など)も同じ部品で出せる
 */
export const FixedPageView = ({ slug, name }: Props) => {
	const lang = useLang();
	const t = useDict().fixedPage;
	const { state, reload } = useFixedPage(slug, lang);
	const page = state.status === 'ready' ? state.page : null;
	const updated = page?.updated_at ? t.updated(page.updated_at) : '';

	return (
		<article className="fixed-page">
			<div className="help-head">
				<h1>{page?.title ?? name}</h1>
				{updated && <p className="fixed-updated">{updated}</p>}
			</div>
			<div className="fixed-body" aria-live="polite">
				{state.status === 'loading' && <Skeleton />}
				{state.status === 'failed' && (
					<div className="help-failed fixed-failed">
						<p>{t.failed(name)}</p>
						<button type="button" onClick={reload}>{t.reload}</button>
					</div>
				)}
				{page && <Markdown source={page.body} heading="h2" />}
			</div>
		</article>
	);
};
