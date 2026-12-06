# claude-plugins

自作 Claude Code プラグインをまとめた個人用マーケットプレイスリポジトリ。
マーケットプレイス名は `hiroki-plugins`、リポジトリ名は `claude-plugins`
(`claude-*` は予約されているため別名にしてある)。

## セッション開始時

各セッションの開始時に、[LEARNINGS.md](LEARNINGS.md) を読み、読み込んだ内容を
2〜3行で簡潔に要約して「処理済み」だとわかるようにすること。
`LEARNINGS.md` と自動メモリ・このファイルとの書き分けは `LEARNINGS.md` 冒頭を参照。

## スキルの観察

作業を 3 件完了するたびに task-observer を呼び、観察した内容を
[skill-observations/log.md](skill-observations/log.md) に追記すること
(1 件 = ユーザーの依頼 1 回)。修正案は `skill-updates/` にステージされ、スキル本体は直接書き換えない。

## 技術スタック

ビルドもパッケージマネージャも無い。中身は次の 4 種類だけ。

- **Markdown** — `SKILL.md` / `agents/*.md` / `README.md`。プラグインの本体はほぼこれ
- **JSON** — `marketplace.json` / `plugin.json` / `hooks.json`
- **Node.js スクリプト**(`.mjs`, ESM) — フックから呼ぶ処理。**Node 標準ライブラリのみ・依存ゼロ**。
  `package.json` も `node_modules` も置かない
- **bash** — フックの入口スクリプト(`hooks/*.sh`)

## 構成

```
.claude-plugin/marketplace.json   マーケットプレイス定義。plugins 配列が唯一の入口
plugins/<name>/
  .claude-plugin/plugin.json       プラグイン manifest(name / version / description / author / keywords)
  README.md                        そのプラグインの説明(ルート README の表からリンク)
  skills/<skill>/SKILL.md           スキル本体。frontmatter は name と description のみ
  agents/<agent>.md                サブエージェント定義(あれば)
  hooks/hooks.json                 フック定義(あれば)
  scripts/ | hooks/*.sh            フックから呼ぶスクリプト
```

## 収録プラグイン

| プラグイン | 役割 |
|---|---|
| `idea-coach` | アイデアを壁打ちで 1 枚の Markdown ストックに蓄積 + 深掘り用コーチエージェント |
| `note-draft` | note アカウント(hiroking22)の文体プロファイルで下書きを生成し note-api で下書き投稿 |
| `session-neta` | SessionEnd フックで作業内容をネタ帳 Markdown に自動書き出し、note-draft に橋渡し |
| `rinteq-slides` | 学会・カンファレンス発表用の個人スライドテンプレートを適用して pptx スライドを生成 |
| `reading-log` | 読書開始・読書メモを 1 冊 1 ファイルの Markdown の置き場(場所はユーザー設定)に記録。書き方の決まりは置き場の CLAUDE.md に従う |
| `kaigo-dx-knowledge` | 介護DXの URL・会話内容を要約し Notion の「介護DXナレッジ」データベースに 1 件登録 |
| `webinar-apply` | Gmail のウェビナー案内から選んだものを申込フォームの確認画面まで入力し、確定前に一括確認 |
| `learning-loop` | `/update-learnings` でセッションの学びをプロジェクトの `LEARNINGS.md` に追記し、`/consolidate-learnings` で統合して原則にまとめる。`task-observer` でスキルの修正案をステージ |
| `life-coach` | 問いで気づきを引き出す人生コーチのスキル + 記録を読んで所見を返す分析エージェント `life-coach-analyst`。個人の材料はリポジトリ外の材料置き場(場所はユーザー設定)から読み、リポジトリには入れない |
| `daily-log` | Claude Code のセッション履歴から 1 日 1 ファイルの日次ログを作る。保存先はユーザー設定。毎朝 launchd → `claude -p` で未作成の日をまとめて作る |
| `feed-digest` | 購読 RSS/Atom フィードの新着を日本語ダイジェストにし、チェックした記事だけ本文を Markdown で保存。保存先・購読先はユーザー設定 |
| `self-clone` | 判断軸・判断ログ・好みをリポジトリ外の置き場(場所はユーザー設定)から読んで判断・提案の根拠にし、「好みに残して」「判断ログに残して」で置き場に書く。書き方の手順は置き場の CLAUDE.md に従う |
| `cobalt-paper` | デスクトップアプリの見た目を Cobalt Paper にするテーマ(フックモジュール `hooks/register.ts`)。色の正本は vault の `cobalt-paper.css` |

`note-draft` と `session-neta` は連携する: `session-neta` が `~/blog-neta/sessions/` の
ネタ帳を選んで文脈を補い、本文執筆は文体プロファイル(`STYLE.md`)を持つ `note-draft` に渡す。
文体の定義を session-neta 側に複製しないこと。

## プラグインを追加するとき

1. `plugins/<name>/` を作り、最低限 `.claude-plugin/plugin.json` と `README.md` を置く
2. `.claude-plugin/marketplace.json` の `plugins` 配列にエントリを足す
   (`name` / `source: "./plugins/<name>"` / `description`)
3. ルート `README.md` の「収録プラグイン」表に 1 行足す
4. `plugin.json` と `marketplace.json` の `description` は日本語で、粒度をそろえる

- `claude plugin update` は `plugin.json` の `version` で更新を判定する。version が同じままだと
  push しても「already at the latest version」となり、インストール済みのキャッシュは更新されない
- スキルの `SKILL.md` frontmatter は基本 `name` と `description` の 2 つ。`description` は
  「どういうときに使う / 使わない」を発動トリガーの言い回しごと具体的に書く(既存スキル参照)。
  `model` / `allowed-tools` など、Claude Codeが公式にサポートするfrontmatterフィールドは、
  明確な理由がある場合は追加してよい
  (例: `plugins/rinteq-slides/skills/rinteq-slides/SKILL.md` の `model: claude-opus-5` —
  スライド生成はレイアウト判断の精度が要るため上位モデルを固定している)

## 動作確認

対話 UI ではなく `claude plugin` CLI を使う(このリポジトリ自身のルールとして)。

```
claude plugin marketplace add rinhanion/claude-plugins   # 最初の1回
claude plugin install <名前>@hiroki-plugins
claude plugin marketplace update hiroki-plugins          # push 後、まずカタログを最新化
claude plugin update <名前>@hiroki-plugins                # 続けてプラグインを最新化
```

インストールしたプラグインのスキルが期待どおりに発動すれば配信は通っている。

## 開発フロー

- **Issue → ブランチ → PR**。`main` に直接コミットしない
- ブランチ名: `feat/<短い説明>` / `fix/<...>` / `chore/<...>`
- コミット・PR タイトルは Conventional Commits(`feat:` `fix:` `chore:` `docs:`)
- コード中のコメントは日本語(既存ファイルが英語で統一されていればそれに合わせる)
- プラグインの中身を変えたら、同じ PR でそのプラグインの `plugin.json` の `version` を上げる
  (修正は patch、機能追加は minor)。上げないと `claude plugin update` で配信されない
- リモート: `github.com/rinhanion/claude-plugins`(private)

### 自走範囲(Issueに着手したら止まらずマージまで進める)

Issue に着手する指示が出たら、原則として確認を挟まずに
**ブランチ → 実装 → 検証 → コミット → push → PR 作成 → マージ** まで一気に進める。
これができるのは、Issue 自体の設計(「やること」「完了条件」)が着手前に固まっている場合に限る。

- Issue に曖昧な点が残っている場合は、着手前に質問して詰める
- マージ前に完了条件を実際に確認する(動作確認、差分の見直し)
- 検証が通らない、または Issue のスコープ外の変更が必要になった場合は、
  マージせずに報告してそこで止まる。スコープ外の発見は直さず、PR本文か別Issueに書く
- この「マージまで Claude が行う」は **このリポジトリ限定** のルール。
  他プロジェクトの `/loop` 運用では「PR作成まで、マージは人間」が既定のまま

## 禁止事項

- `main` に直接コミット / push しない(必ず Issue → ブランチ → PR)
- Node スクリプトに npm 依存を足さない。`package.json` / `node_modules` を作らない
- フックスクリプトを失敗時に非ゼロ終了させない。node が無い・落ちる・読めない、
  どの場合でも黙って `exit 0`(セッション終了を妨げないため。`session-neta/hooks/session-end.sh` 参照)
- `marketplace.json` のプラグインエントリに `version` を書かない(コミット追跡に任せる)
- 手順やドキュメントで対話 UI(`/plugin`)を前提にしない。`claude plugin` CLI に統一する
- `note-draft` の文体プロファイル(`STYLE.md`)を `session-neta` 側に複製しない
- ドキュメントに飾りの固有名(人名・ハンドル)を書かない。動作に効く識別子だけ残す
