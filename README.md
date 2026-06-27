# KenketsuRedirector

「献血のあしあと」から「けんけつノート」へのサービス移行案内ページ。  
Cloudflare Pages で動作する軽量リダイレクター。

## ルート

| パス | 動作 |
|---|---|
| `/` | サービス統合の案内ページ |
| `/u/{userId}` | ユーザーのスタンプページへ案内 |
| `/u/{userId}/*` | 同上（配下パスも対応） |
| `/s/{shareId}` | 閲覧共有ページへ案内 |

いずれもリダイレクトではなく、移行案内HTMLを表示してからボタンで新サイトへ誘導する。

## 構成

```
public/
  index.html        # トップページ（静的）
functions/
  _template.js      # 共通HTML生成
  u/
    [userId].js     # /u/{userId}
    [userId]/
      [[path]].js   # /u/{userId}/* (catch-all)
  s/
    [shareId].js    # /s/{shareId}
```

## デプロイ

Cloudflare Pages にリポジトリを接続し、以下の設定でデプロイ。

- **Framework preset**: None
- **Build command**: 空欄
- **Build output directory**: `public`
