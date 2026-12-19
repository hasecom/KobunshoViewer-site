import { useDict } from '@/i18n';
import { asset } from '@/site';
import { StoreBadge } from '@/components/StoreBadge';
import { TopBar } from '@/components/TopBar';
import { Unofficial } from '@/components/Unofficial';
import { ScreenPager } from './ScreenPager';

/** 最初の画面: 見出し・説明・App Store のバッジ・非公式である旨と、右に iPhone の画面 */
export const Hero = () => {
	const t = useDict();
	return (
		<header className="hero">
			<div className="wrap">
				<div className="bar"><TopBar page="home" /></div>
				<div className="hero-body">
					<div>
						{/* 句の途中で折り返さないよう、句ごとに span にする(CSS で inline-block) */}
						<h1>{t.hero.title.map((phrase) => <span key={phrase}>{phrase}</span>)}</h1>
						<p className="lead">{t.hero.lead}</p>
						<div className="get"><StoreBadge /><span>{t.hero.availability}</span></div>
						<Unofficial />
					</div>
					<div className="hero-visual">
						<ScreenPager />
						<img className="hero-badge" src={asset('icon-180.png')} alt="" width="88" height="88" />
					</div>
				</div>
			</div>
		</header>
	);
};
