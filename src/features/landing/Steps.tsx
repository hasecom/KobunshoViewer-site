import { useDict } from '@/i18n';
import { SectionHead } from './SectionHead';

/** 使い方の流れ: ZIP を共有 →「公文書ビューア」を選ぶ → 鑑文から通知書へ → PDF。番号は CSS で付ける */
export const Steps = () => {
	const t = useDict().steps;
	return (
		<section aria-labelledby="steps">
			<SectionHead id="steps" title={t.title}>{t.lead}</SectionHead>
			<ol className="steps">
				{t.items.map((s) => (
					<li key={s.title}><h3>{s.title}</h3><p>{s.body}</p></li>
				))}
			</ol>
		</section>
	);
};
