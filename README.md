# IgxGrid ローカライズ方法

IgxGrid の表示を、日本語にローカライズするサンプルです。
リソース文字列のパッケージ `igniteui-angular-i18n` の日本語リソースを `changei18n` 関数で登録し、Angular には `ja` ロケールを登録しています。
IgxGrid には `locale` を `ja-JP` に設定して、日付や数値の書式を日本語にしています。

詳しい解説は、KB 記事「[IgxGrid ローカライズ方法](https://kb.jp.infragistics.com/?p=535)」を参照してください。

## ポイント

- [src/app/app.config.ts](src/app/app.config.ts): Angular への `ja` ロケールの登録 (`registerLocaleData`)、`LOCALE_ID` の設定、Ignite UI for Angular への日本語リソース文字列の登録 (`changei18n(IgxResourceStringsJA)`) を行っています。
- [src/app/home/home.html](src/app/home/home.html): `igx-grid` の `locale` に `ja-JP` を設定しています。フィルター、行の選択、ツールバーの列の非表示、集計、グループ化の領域などで、日本語の文字列が表示されます。
- [src/app/home/home.ts](src/app/home/home.ts): 1000 行 × 100 列の確認用データと、列の定義を生成しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
