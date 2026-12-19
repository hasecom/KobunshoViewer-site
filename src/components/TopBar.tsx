import { useDict } from '@/i18n';
import { asset, paths } from '@/site';
import type { PageKind } from '@/routes';

type Props = { page: PageKind };

/** 上の帯: ロゴとヘルプへのリンク */
export const TopBar = ({ page }: Props) => {
	const t = useDict();
	return (
		<>
			<a className="brand" href={paths.home}><img src={asset('icon-64.png')} alt="" width="32" height="32" />{t.appName}</a>
			<div className="bar-end">
				<a className="bar-link" href={paths.help} aria-current={page === 'help' ? 'page' : undefined}>{t.common.help}</a>
			</div>
		</>
	);
};
