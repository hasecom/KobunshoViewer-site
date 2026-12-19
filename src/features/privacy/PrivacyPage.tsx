import { useDict } from '@/i18n';
import { TopBar } from '@/components/TopBar';
import { Footer } from '@/components/Footer';
import { FixedPageView } from '@/features/fixedPage/FixedPageView';

/** プライバシーポリシー。本文は haseth-api の固定ページ(privacy)で持ち、ここでは読んで出すだけ */
export const PrivacyPage = () => {
	const t = useDict();
	return (
		<>
			<header className="wrap bar"><TopBar page="privacy" /></header>
			<main className="wrap">
				<FixedPageView slug="privacy" name={t.common.privacy} />
			</main>
			<Footer page="privacy" />
		</>
	);
};
