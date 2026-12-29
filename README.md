# Rita（リタ）

🇯🇵 日本語 | [🇬🇧 English](#rita-1)

助けが必要な人と、スキルや物・スペースを提供できる人をつなぐコミュニティ Web アプリです。スマートフォン向け（モバイルファースト）に、React と Firebase で作りました。

**デモ:** https://rita-inky.vercel.app
_（スマートフォンの画面幅での表示をおすすめします）_

> これは最初のバージョンで、チーム開発で作りました。今後も改善を続ける予定です。

## 主な機能

- メールアドレスまたは Google でのログイン・新規登録
- メールによるパスワード再設定
- 依頼の作成（カテゴリ、内容、金額、所要時間、場所、日程、詳細）
- 最新の依頼の一覧表示、カテゴリでの絞り込み、キーワード検索
- 依頼の詳細ページ（自分の投稿は削除できます）
- 依頼ごとのチャット（投稿者に連絡でき、チャット一覧もあります）
- マイページ（プロフィール、投稿数、自分の投稿）

## 使用技術

- React（Vite）、React Router
- Firebase Authentication
- Cloud Firestore（投稿とチャット、リアルタイム更新）
- Vercel でデプロイ

## 担当した部分

**チーム開発のとき**

- ログイン画面と Firebase Authentication によるログイン機能
- Cloud Firestore との連携（投稿とメッセージの取得）
- チャット機能（一部のみ完成）
- Git と GitHub を使ったチーム開発

**チーム開発の後（個人で改善）**

- 投稿データの処理を `services/posts.js` にまとめ、画面ごとの重複をなくした
- 依頼ごとのチャット（チャット一覧、最新50件の表示）
- マイページ、自分の投稿一覧、投稿の削除
- ルーティングの修正（パスワード再設定、未定義のアドレスの対応、Vercel での再読み込み）
- Firestore のセキュリティルールの見直し

## セットアップ

```bash
git clone https://github.com/Kaneki-09/Rita.git
cd Rita
npm install
```

プロジェクトのルートに `.env` ファイルを作り、自分の Firebase プロジェクトの設定を書きます。

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_FIREBASE_MEASUREMENT_ID=
```

アプリを起動します。

```bash
npm run dev
```

Firebase コンソールで **Authentication**（メール/パスワードと Google）を有効にし、**Firestore** データベースを作成してください。写真のアップロードには Cloud Storage が必要ですが、デモでは設定していないため、写真なしで投稿されます。

## フォルダ構成

```
src/
  pages/        画面（ホーム、依頼作成、詳細、マイページなど）
  components/   共通パーツ（ヘッダー、フッター、カード、チャット）
  services/     Firebase の処理（投稿、チャット、認証）
  hooks/        データ取得（usePosts、useMyPosts、useAuth）
```

## 既知の制限

- Cloud Storage を設定するまで、写真のアップロードは使えません
- チャットはテキストのみで、既読や通知はありません
- LINE と Apple のログインボタンはまだ動作しません
- 画面は日本語のみです

## スクリーンショット

<!-- TODO: 2〜3枚追加してください。例:
![ホーム](docs/home.png) -->

---

# Rita

[🇯🇵 日本語](#rita（リタ）) | 🇬🇧 English

A community web app where people post requests for help and offer skills, services or things to lend, and contact each other by chat. Built mobile-first with React and Firebase.

**Live demo:** https://rita-inky.vercel.app
_(Best viewed at phone width. The interface is in Japanese.)_

> This is the first version of the app, built as a team project. I plan to keep improving it.

## Features

- Sign up and log in with email and password, or with Google
- Password reset by email
- Create a request (category, description, price, time, place, dates and details)
- Browse the latest requests, filter by category, and search by keyword
- Request detail page, with delete for your own posts
- Chat per request: contact the person who posted, with a chat inbox
- Dashboard with your profile, post count and your own posts

## Tech stack

- React (Vite) and React Router
- Firebase Authentication
- Cloud Firestore (posts and chats, with live updates)
- Deployed on Vercel

## My part

**During the team project**

- Login screen and login with Firebase Authentication
- Cloud Firestore integration (reading posts and messages)
- Chat feature (partly completed)
- Team development with Git and GitHub

**After the team project (my own improvements)**

- Moved post handling into `services/posts.js` to remove duplicate code across screens
- Chat per request (chat inbox, newest 50 messages shown)
- Dashboard, "my posts" list and deleting your own posts
- Routing fixes (password reset, unknown addresses, page refresh on Vercel)
- Reviewed the Firestore security rules

## Getting started

```bash
git clone https://github.com/Kaneki-09/Rita.git
cd Rita
npm install
```

Create a `.env` file in the project root with your own Firebase project settings:

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_FIREBASE_MEASUREMENT_ID=
```

Then start the app:

```bash
npm run dev
```

In the Firebase console, enable **Authentication** (Email/Password and Google) and create a **Firestore** database. Photo upload also needs Cloud Storage, which is not set up in the demo, so requests are posted without photos.

## Project structure

```
src/
  pages/        screens (home, new request, detail, dashboard...)
  components/   shared parts (header, footer, cards, chat)
  services/     Firebase calls (posts, chats, auth)
  hooks/        data hooks (usePosts, useMyPosts, useAuth)
```

## Known limitations

- Photo upload is turned off until Cloud Storage is set up
- Chat is text only, with no read receipts or notifications
- The LINE and Apple sign-in buttons are placeholders
- The interface is Japanese only

## Screenshots

<!-- TODO: add 2 or 3 screenshots, for example:
![Home](docs/home.png) -->
