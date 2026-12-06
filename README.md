# claude-plugins

自分用のClaudeプラグインをまとめておくマーケットプレイスリポジトリ。マーケットプレイス名は `hiroki-plugins`(リポジトリ名は `claude-plugins`)。新しいプラグインを作るたびに `plugins/` 以下にフォルダを追加し、`.claude-plugin/marketplace.json` の `plugins` 配列にエントリを足していく。

## 使い方

このリポジトリをClaude Codeにマーケットプレイスとして追加する(最初の1回だけ):

```
/plugin marketplace add rinhanion/claude-plugins
```

対話UIが使えない環境ではCLIでも同じことができる:

```
claude plugin marketplace add rinhanion/claude-plugins
```

プラグインをインストールする:

```
/plugin install <プラグイン名>@hiroki-plugins
```

このリポジトリを更新(git push)した後、インストール済みのプラグインを最新化する:

```
claude plugin marketplace update hiroki-plugins
claude plugin update <プラグイン名>@hiroki-plugins
```

更新の有無は各プラグインの `plugin.json` の `version` で判定される。プラグインを変更したら `version` を上げてからpushする(上げないと `update` しても取り込まれない)。

## 収録プラグイン

| プラグイン | 内容 |
|---|---|
| [idea-coach](plugins/idea-coach/README.md) | アプリ・Webサービスのアイデアをストックする壁打ち相手 + 本気で詰めるコーチエージェント |
| [note-draft](plugins/note-draft/README.md) | 過去のnote記事から抽出した本人の文体で、noteの下書き記事を生成するプラグイン |
| [session-neta](plugins/session-neta/README.md) | Claude Codeでの作業内容をセッション終了時にブログのネタ帳として自動で書き出し、note-draftに渡して記事化するプラグイン |
| [rinteq-slides](plugins/rinteq-slides/README.md) | 学会・カンファレンス発表用の個人スライドテンプレートを適用してpptxスライドを生成するプラグイン |
| [reading-log](plugins/reading-log/README.md) | 読書開始と読書メモを、1冊1ファイルのMarkdownの置き場(場所はユーザー設定)に記録するプラグイン |
| [kaigo-dx-knowledge](plugins/kaigo-dx-knowledge/README.md) | 介護DXのURLや会話内容を要約し、Notionの「介護DXナレッジ」データベースに1件登録するプラグイン |
| [webinar-apply](plugins/webinar-apply/README.md) | メールに届いたウェビナー案内から興味のありそうなものを選び、参加申し込みフォームを確認画面まで入力して確定前に確認を取るプラグイン |
| [learning-loop](plugins/learning-loop/README.md) | セッションの作業をふりかえり、効いた型・失敗・業務知識などの学びをプロジェクトのLEARNINGS.mdに追記し、定期的に統合して原則にまとめ、スキルの使われ方を観察して修正案をステージするプラグイン |
| [life-coach](plugins/life-coach/README.md) | 仕事・副業・生活の相談やふりかえりに伴走し、問いで気づきを引き出す人生コーチ + 記録を横断して所見を返す分析エージェント。個人の材料はリポジトリ外の材料置き場から読む |
| [daily-log](plugins/daily-log/README.md) | Claude Codeのセッション履歴から、やったこと・気づき・繰り返し出てきた作業を1日1ファイルの日次ログにまとめ、毎朝の自動実行で前日分と未作成の日を作るプラグイン |
| [feed-digest](plugins/feed-digest/README.md) | 購読しているRSS/Atomフィードの新着を、要約・視点の一言・おすすめ度つきの日本語ダイジェストにまとめ、チェックした記事だけ本文をMarkdownで保存するプラグイン |
| [self-clone](plugins/self-clone/README.md) | 本人の判断軸・判断ログ・好みをリポジトリ外の置き場から読んで判断や提案の根拠にし、「好みに残して」「判断ログに残して」で置き場に書くプラグイン |
| [cobalt-paper](plugins/cobalt-paper/README.md) | Claude デスクトップアプリの配色と会話の見た目を、自作デザインシステム Cobalt Paper(青みの白の台紙とコバルト1色)にするテーマのプラグイン |
