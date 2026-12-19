import { useDict } from '@/i18n';
import { appStoreUrl, asset } from '@/site';

/**
 * App Store のバッジ。Apple の配布物(public/assets/app-store-ja.svg)をそのまま使い、手を加えない。
 * アプリを公開するまで(site.ts の APP_STORE_ID が null のあいだ)は、リンクのない「近日公開」を出す
 */
export const StoreBadge = ({ className = 'store' }: { className?: string }) => {
	const t = useDict();
	const url = appStoreUrl();
	if (!url) return <span className={`${className} store-soon`}>{t.common.storeSoon}</span>;
	return (
		<a className={className} href={url}>
			<img src={asset('app-store-ja.svg')} alt={t.common.storeBadgeAlt} width="150" height="50" />
		</a>
	);
};
