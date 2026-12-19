import { useDict } from '@/i18n';

/**
 * 非公式のアプリである旨。行政機関のものと取り違えられないよう、
 * 最初の画面(バッジのすぐ下)と、どのページでも一番下に必ず出す
 */
export const Unofficial = () => <p className="unofficial">{useDict().common.unofficial}</p>;
