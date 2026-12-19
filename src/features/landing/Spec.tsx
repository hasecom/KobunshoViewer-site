import { useDict } from '@/i18n';
import { SectionHead } from './SectionHead';

/**
 * 分類ごとに行で並べる欄。「できること」(spec)と「できないこと・制限」(limits)で同じ形を使う。
 * 中身はアプリの docs/features.md に合わせる
 */
export const Spec = ({ kind }: { kind: 'spec' | 'limits' }) => {
	const t = useDict()[kind];
	return (
		<section aria-labelledby={kind}>
			<SectionHead id={kind} title={t.title}>{t.lead}</SectionHead>
			<div className="spec">
				{t.groups.map((g) => (
					<div className="spec-group" key={g.title}>
						<h3>{g.title}</h3>
						<ul>{g.items.map((item) => <li key={item}>{item}</li>)}</ul>
					</div>
				))}
			</div>
		</section>
	);
};
