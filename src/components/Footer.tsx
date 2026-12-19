import { useDict, useLang } from '@/i18n';
import { contactUrl, paths } from '@/site';
import type { PageKind } from '@/routes';
import { StoreBadge } from './StoreBadge';
import { Unofficial } from './Unofficial';

/** 一番下。トップにはバッジ、ほかのページにはトップへ戻るリンクを出す。非公式である旨はどのページにも出す */
export const Footer = ({ page }: { page: PageKind }) => {
	const lang = useLang();
	const t = useDict();
	return (
		<footer>
			<div className="wrap">
				{page === 'home' && <StoreBadge className="store store-foot" />}
				<nav aria-label={t.common.navLabel}>
					{page !== 'home' && <a href={paths.home}>{t.common.home}</a>}
					{page !== 'help' && <a href={paths.help}>{t.common.help}</a>}
					{page !== 'privacy' && <a href={paths.privacy}>{t.common.privacy}</a>}
					<a href={contactUrl(lang)}>{t.common.contact}</a>
				</nav>
				<div className="foot-notes">
					<Unofficial />
					<p>{t.common.footnote}</p>
				</div>
			</div>
		</footer>
	);
};
