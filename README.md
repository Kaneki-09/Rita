<a id="ja"></a>

**日本語** | [English](#en)

# Rita

地域の「お手伝い」「スキル提供」「物・スペースの貸し出し」を投稿して、近くの人とチャットでつながれる、モバイルファーストのコミュニティ Web アプリです。

**デモ:** https://rita-inky.vercel.app

|                         ホーム                         |                              依頼作成                              |                         チャット                         |                         マイページ                          |
| :----------------------------------------------------: | :----------------------------------------------------------------: | :------------------------------------------------------: | :---------------------------------------------------------: |
| <img src="docs/home.png" width="180" alt="ホーム画面"> | <img src="docs/create-request.png" width="180" alt="依頼作成画面"> | <img src="docs/chat.png" width="180" alt="チャット画面"> | <img src="docs/dashboard.png" width="180" alt="マイページ"> |

## 主な機能

- メール登録・ログイン、パスワード再設定
- 依頼の投稿・一覧・カテゴリ別表示・キーワード検索
- 依頼の詳細ページ、投稿者のみ削除可能
- 依頼ごとの 1 対 1 チャット(リアルタイム)
- チャット一覧と未読バッジ
- マイページ(自分の投稿数・投稿一覧)

## 技術スタック

React (Vite) / React Router / Firebase (Authentication, Firestore) / react-firebase-hooks / Vercel

## 担当した部分

- チーム開発のとき:
  - ログイン画面と Firebase Authentication によるログイン機能
  - Cloud Firestore との連携（投稿とメッセージの取得）
  - チャット機能（一部のみ完成）
  - Git と GitHub を使ったチーム開発
- チーム開発の後（個人で改善）:
  - Firestore セキュリティルールの作成(投稿は投稿者のみ編集・削除、チャットは参加者のみ閲覧)
  - 依頼ごとのチャット設計(`chats/{postId_uid}` とサブコレクション `messages`)
  - 未読バッジ、ルーティングの整理、Vercel での SPA 設定
  - 認証エラーの日本語化

## セットアップ

```bash
git clone https://github.com/Kaneki-09/Rita.git
cd Rita
npm install
```

プロジェクト直下に `.env` を作成し、Firebase の設定値を入れます(`.env` は Git に含めないでください)。

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

```bash
npm run dev
```

Firestore のルールは `firestore.rules` にあります。Firebase コンソールで公開してください。Vercel にデプロイする場合は、Authentication → 設定 → 承認済みドメインにデプロイ先のドメインを追加します。

## 既知の制限

- 画像アップロードは無効です(Firebase Storage は Blaze プランが必要なため)。
- プッシュ通知はなく、アプリ内の未読バッジのみです。
- LINE / Apple ログインのボタンは見た目のみです。
- 一部の広告ブロッカーが Firestore のリアルタイム接続を遮断し、チャットが表示されない場合があります。

---

<a id="en"></a>

[日本語](#ja) | **English**

# Rita

A mobile-first community web app where people post requests for help, skills, or items and spaces to lend, then connect with neighbors through chat.

**Demo:** https://rita-inky.vercel.app

|                          Home                           |                               Create request                                |                          Chat                           |                         Dashboard                          |
| :-----------------------------------------------------: | :-------------------------------------------------------------------------: | :-----------------------------------------------------: | :--------------------------------------------------------: |
| <img src="docs/home.png" width="180" alt="Home screen"> | <img src="docs/create-request.png" width="180" alt="Create request screen"> | <img src="docs/chat.png" width="180" alt="Chat screen"> | <img src="docs/dashboard.png" width="180" alt="Dashboard"> |

## Features

- Email sign-up, login, and password reset
- Create, list, filter by category, and search requests
- Request detail page; only the author can delete
- One-to-one real-time chat per request
- Chat inbox with an unread badge
- Dashboard with your own posts

## Tech stack

React (Vite) / React Router / Firebase (Authentication, Firestore) / react-firebase-hooks / Vercel

## My part

- During the team project:
  -Login screen and login with Firebase Authentication
  - Cloud Firestore integration (reading posts and messages)
  - Chat feature (partly completed)
  - Team development with Git and GitHub
- After the team project (my own improvements):
  - Wrote the Firestore security rules (posts editable only by the author, chats readable only by participants)
  - Designed per-request chat (`chats/{postId_uid}` with a `messages` subcollection)
  - Added the unread badge, cleaned up routing, and set up the Vercel SPA rewrite
  - Localized authentication error messages

## Setup

```bash
git https://github.com/Kaneki-09/Rita.git
cd Rita
npm install
```

Create a `.env` file in the project root with your Firebase config (never commit it):

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

```bash
npm run dev
```

The Firestore rules are in `firestore.rules`; publish them in the Firebase console. When deploying to Vercel, add the deployed domain under Authentication → Settings → Authorized domains.

## Known limitations

- Image upload is disabled (Firebase Storage requires the Blaze plan).
- There are no push notifications, only the in-app unread badge.
- The LINE and Apple login buttons are visual placeholders.
- Some ad blockers block Firestore's real-time connection, which can leave the chat empty.
