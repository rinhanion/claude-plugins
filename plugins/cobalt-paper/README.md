# cobalt-paper

Claude デスクトップアプリ(とスマホアプリ)の見た目を、自作デザインシステム Cobalt Paper にするテーマです。
セッションが始まると `$.theme.set` でテーマを当てます。ターミナルの Claude Code には効きません。

## 変わるところ

- **配色**: ライトは青みの白の台紙と濃紺の文字、ダークは同じ紙を暗い部屋で見た版。アクセントはコバルト1色。純白は使わない
- **会話**: 自分の吹き出しは cobalt-50 の地に角丸14。返事は台紙にそのまま置く。本文はゴシック系の 15/27、見出しは medium
- 許可を求めるダイアログ・質問の欄・コードブロック・入力欄は、アプリ標準の見た目のまま

書体は種類(ゴシック系など)しか指定できないため、IBM Plex Sans JP は名前では指定していません。

## 入れ方

ターミナルで実行します。

```
claude plugin install cobalt-paper@hiroki-plugins
```

## 色の正本

色の正本は vault の `テンプレート/cobalt-paper/cobalt-paper.css` です。そちらを変えたら、`hooks/register.ts` の色も合わせて直し、`plugin.json` の `version` を上げます。

## ファイル

- `hooks/hooks.json` — 読み込むモジュール(`register.ts`)の指定
- `hooks/register.ts` — テーマの本体。色と会話の見た目
- `hooks/make-colors.js` / `make-colors.d.ts` — 少数の色からテーマ全体の色を作るヘルパー。Claude Code の plugin-authoring スキルに同梱されているものを、手を加えずに写したもの。Claude Code を更新したら写し直し、色の検査をやり直す
