# KobunshoViewer-site

公文書ビューア(iOS アプリ)の紹介ページ・ヘルプ・プライバシーポリシー。GitHub Pages で `https://hasecom.github.io/KobunshoViewer-site/` に出す。

Vite + React + TypeScript。ビルド時に全ページを HTML に書き出す。構成と直し方は [CLAUDE.md](CLAUDE.md)。

```bash
npm install
npm run dev      # http://localhost:8766/KobunshoViewer-site/
npm run build    # dist/ に書き出す
```

ヘルプとプライバシーポリシーの本文は haseth-api(CMS)で持ち、ページを開いたときに公開 API から読む。プライバシーポリシーの本文の下書きは [docs/privacy-policy.ja.md](docs/privacy-policy.ja.md)。
