import { useContext } from 'react';
import type { Lang } from '@/site';
import type { Dict } from './types';
import { ja } from './ja';
import { LangContext } from './context';

/** 日本語だけ。言語を足すときは、ここに同じ型(Dict)の文言を足す */
export const dicts: Record<Lang, Dict> = { ja };

/** いまのページの言語(API の lang_code に渡す) */
export const useLang = () => useContext(LangContext);
/** いまの言語の文言 */
export const useDict = () => dicts[useContext(LangContext)];

export { LangProvider } from './LangProvider';
