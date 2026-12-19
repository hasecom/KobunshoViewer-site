# CLAUDE.md

公文書ビューア(iOS アプリ)の紹介サイト。`https://hasecom.github.io/KobunshoViewer-site/`(GitHub Pages の標準の URL。リポジトリ名のサブパスの下)。日本語だけ。

## 構成

Vite + React 19 + TypeScript。ビルド時に全ページを HTML に書き出し(プリレンダー)、ブラウザでは動き(画面送り・ヘルプとプライバシーポリシーの読み込み・検索)だけを付ける。サーバはない。

```
src/
  site.ts            URL・サブパス(BASE)・App Store の ID・API の場所・お問い合わせ先(値はここだけで持つ)
  routes.ts          全ページ(サイトの中のパス・種類)。ビルドはここにあるものだけを書き出す
  head.ts            ページごとの <head>(タイトル・説明・canonical・OGP)
  App.tsx            ページの種類 → 部品
  main.tsx           ブラウザの入口(書き出した HTML に hydrate、dev では描く)
  entry-server.tsx   ビルド時の入口(scripts/prerender.js から呼ぶ)
  style.css          見た目はすべてここ(素の CSS。クラス名で部品と結ぶ)
  i18n/              文言。ja.ts(型は types.ts の Dict)。部品は useDict() で受け取る
  components/        どのページにも出るもの(上の帯・一番下・App Store のバッジ・非公式である旨・アイコン)と、本文の Markdown(markdown.ts・MarkdownView.tsx)
  features/landing/  トップ(紹介)。LandingPage.tsx が欄の順番を決める
  features/help/     ヘルプ(/help/)。haseth-api の公開 API を読む(api.ts)、検索(search.ts)
  features/fixedPage/ haseth-api の固定ページを1枚出す部品(題名・最終更新日・本文)。slug を渡して使う
  features/privacy/  プライバシーポリシー(/privacy/)。固定ページの部品を slug `privacy` で使うだけ
public/              そのまま出すもの(アイコン・画面の写真・App Store のバッジ)
scripts/prerender.js routes.ts の全ページを dist/{path}index.html に書き出す
vite.config.ts       base(サブパス)はここだけで持つ
docs/privacy-policy.ja.md  CMS に貼るプライバシーポリシーの本文の下書き(サイトには出ない)
```

## 書くこと・書かないこと

- **機能・制限・料金は、アプリの `docs/features.md`(KobunshoViewer リポジトリ)に合わせる。** 書いていないことを書かない。アプリを変えたら、ここの文言(`src/i18n/ja.ts`)も合わせる
- **非公式である旨**(`common.unofficial`)は、最初の画面と、どのページでも一番下に必ず出す。文言は変えない
- 「公式」「e-Gov 対応アプリ」のように、公式のものと取り違えられる言い方をしない(「e-Gov 電子申請などで届く公文書を開く」という説明としての言及はよい)。行政機関のロゴ・紋章・それを思わせる図案は使わない
- 「個人が開発した」という言い方はしない
- **正式版の金額は書かない**(App Store に表示されるもの)。「買い切り・継続課金なし」とだけ書く
- **画面の写真に実際の公文書を載せない。** 載せてよいのは、アプリに同梱している架空のサンプル(文書の中に「サンプル」「架空」と出ているもの)と、文書の出ていない画面だけ

## 直すとき

- **文言**は `src/i18n/ja.ts`。部品に文言を直接書かない
- **リンクと画像の URL** は、部品に `/help/` や `/assets/…` と直接書かない。サイトの中のリンクは `site.ts` の `paths`、`public/` のものは `asset()` を使う(サブパスが付く)。`index.html` の中では `%BASE_URL%` を使う
- **見た目**は `src/style.css`。部品の class 名を変えたら CSS も合わせる
- **ページを足す**: `routes.ts` に足し、`App.tsx` の `PAGES` と `i18n/types.ts` の `meta` を足す
- **画面の写真**は `public/assets/screens/{name}.webp`(iPhone の画面そのまま 1320×2868 を 720 幅に。`cwebp -q 82 -resize 720 0`)。名前は `i18n/types.ts` の `ScreenName`
- **App Store のバッジ**: アプリを公開したら `site.ts` の `APP_STORE_ID` に ID(`id` から始まる)を入れる。null のあいだは「App Store で近日公開」(リンクなし)が出て、入れるとバッジとリンクに変わる。バッジは Apple の配布物そのまま(`public/assets/app-store-ja.svg`)。色や形を変えない
- **お問い合わせ**はこのサイトに置かず、it.hasethblog.com のフォームへリンクする(`site.ts` の `contactUrl`。静的なサイトは問い合わせ API のキーを隠して持てないため)
- **プライバシーポリシー**の本文は haseth-api の固定ページで持ち、CMS「固定ページ」(サービス `kobunshoviewer`・ページ名 `privacy`・日本語・公開)で直す。サイトのコードは変えない
  - 公開 API: `GET https://api.hasethblog.com/api/public/fixed-pages/kobunshoviewer/privacy?lang_code=ja`
  - 応答は `{ "result": { service, slug, lang_code, title, body(Markdown), updated_at } }`。無い・公開していないときは 404 で、ページには「読み込めませんでした」と再読み込みのボタンが出る
  - 本文の下書きは `docs/privacy-policy.ja.md`(ファイルの中身をそのまま CMS の本文に貼る。題名は「プライバシーポリシー」)。アプリの動きを変えたら、下書きと CMS の両方を直す
  - 別の固定ページ(利用規約など)を足すときは、`features/fixedPage/api.ts` の `FixedPageSlug` に名前を足し、`features/privacy/` と同じ形のページを作る
- **ヘルプ**の記事は haseth-api で持ち、CMS「アプリのヘルプ」(サービス `kobunshoviewer`)で直す。サイトのコードは変えない
  - 公開 API: `GET https://api.hasethblog.com/api/public/app-help/kobunshoviewer?lang_code=ja`
  - 記事へのリンクは `/help/#{カテゴリ}--{記事}`。記事がまだ1件も無いあいだは「ヘルプは準備中です」と出る
- 本文の Markdown で使える書式は `components/markdown.ts` にあるものだけ(段落・見出し `##`〜`####`・箇条書き・番号付き・1行だけの画像・**太字**・`コード`・[リンク](https://…))。表や HTML は使えない
- localhost・LAN の IP で開くと、同じホストの :8091(ローカルの haseth-api)を読む
- **haseth-api 側で、このサイトの Origin(`https://hasecom.github.io`。Origin にパスは付かない)を `CheckOrigin` と `config/cors.php` に許可してあること。** 足りないと、ブラウザからヘルプもプライバシーポリシーも読めない
- バージョン情報(/releases/)は、アプリを公開してから足す(lensfile-site の `features/releases/` と同じ作りにする)

## コマンド

```bash
npm run dev        # 開発サーバ(http://localhost:8766/KobunshoViewer-site/)。<head> は最低限
npm run build      # 型チェック → ビルド → プリレンダー(dist/)
npm run preview    # dist/ を同じ URL で出す(本番と同じ HTML を、同じサブパスで確かめる)
npm run lint
npm test           # vitest(Markdown・検索・ページと <head>・日付)
```

変更のあとは `npm run lint && npm test && npm run build` を通す。

## 公開

- `main` に入ると GitHub Actions(`.github/workflows/deploy.yml`)がビルドして Pages に出す。PR ではビルドとテストだけ
- リポジトリの Settings → Pages → Source を「GitHub Actions」にしておく
- 作業は `main` からブランチを切って PR を出す

### 独自ドメインに戻すとき

サブパスなしの独自ドメイン(例: `https://kobunshoviewer.hasethblog.com`)で出すことにしたら、次を直す。部品は変えなくてよい。

1. `vite.config.ts` の `BASE` を `'/'` にする
2. `src/site.ts` の `SITE_ORIGIN` をそのドメインにする(`routes.test.ts` の URL も合わせる)
3. `public/CNAME` を置く(中身はドメイン名だけ)。DNS で、そのドメインの CNAME を `hasecom.github.io` に向ける
4. haseth-api の `CheckOrigin` と `config/cors.php` に、新しい Origin を足す
5. この文書と `README.md`・`.github/workflows/deploy.yml` の URL を直す
