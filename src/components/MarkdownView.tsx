import { Fragment } from 'react';
import { parseMarkdown, type Inline } from './markdown';

const InlineNodes = ({ nodes }: { nodes: Inline[] }) => (
	<>
		{nodes.map((n, i) => {
			switch (n.type) {
				case 'strong': return <strong key={i}>{n.text}</strong>;
				case 'code': return <code key={i}>{n.text}</code>;
				case 'link': return <a key={i} href={n.href} rel="noopener">{n.text}</a>;
				default: return <Fragment key={i}>{n.text}</Fragment>;
			}
		})}
	</>
);

/**
 * ヘルプの記事・固定ページ(プライバシーポリシーなど)の本文。書式は markdown.ts で決める。
 * 見出しの段は置く場所で変える: ヘルプの記事(h3)の中では h4、ページの題名(h1)のすぐ下では h2
 */
export const Markdown = ({ source, heading: Heading = 'h4' }: { source: string; heading?: 'h2' | 'h4' }) => (
	<>
		{parseMarkdown(source).map((b, i) => {
			switch (b.type) {
				case 'heading': return <Heading key={i}><InlineNodes nodes={b.content} /></Heading>;
				case 'ul': return <ul key={i}>{b.items.map((item, j) => <li key={j}><InlineNodes nodes={item} /></li>)}</ul>;
				case 'images': return <p key={i} className="md-images">{b.images.map((img, j) => <img key={j} src={img.src} alt={img.alt} loading="lazy" decoding="async" />)}</p>;
				case 'ol': return <ol key={i}>{b.items.map((item, j) => <li key={j}><InlineNodes nodes={item} /></li>)}</ol>;
				default: return <p key={i}>{b.lines.map((line, j) => <Fragment key={j}>{j > 0 && <br />}<InlineNodes nodes={line} /></Fragment>)}</p>;
			}
		})}
	</>
);
