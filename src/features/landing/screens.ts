import type { ScreenName } from '@/i18n/types';
import { asset } from '@/site';

/**
 * 画面の写真の場所。写真は iPhone の画面そのまま(1320×2868)を 720 幅にしたもの。
 * 載せるのは、アプリに同梱している架空のサンプルと、文書の出ていない画面だけ(実際の公文書は載せない)
 */
export const screenSrc = (name: ScreenName) => asset(`screens/${name}.webp`);

/** <img> に書く大きさ(読み込む前の場所取り用。縦横比だけが効く) */
export const SCREEN_SIZE = { width: 360, height: 782 } as const;
