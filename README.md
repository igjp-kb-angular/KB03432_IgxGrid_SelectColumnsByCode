# IgxGrid 列の選択／非選択をコードで行う。

IgxGrid の列の選択と選択解除を、コードから行うサンプルです。
列選択を有効にした IgxGrid の `selectColumns`、`deselectColumns`、`selectAllColumns`、`deselectAllColumns` の各メソッドを呼び出すと、指定した列、またはすべての列を、選択したり選択解除したりできます。
画面の 4 つのボタンで、それぞれのメソッドを呼び出せます。

詳しい解説は、KB 記事「[IgxGrid 列の選択／非選択をコードで行う。](https://kb.jp.infragistics.com/?p=3432)」を参照してください。

## ポイント

- [src/app/home/home.ts](src/app/home/home.ts): ボタンのクリックで、IgxGrid の `selectColumns(["CompanyName", "Address"], true)` などのメソッドを呼び出しています。
- [src/app/home/home.html](src/app/home/home.html): `columnSelection` に `multiple` を指定した IgxGrid と、4 つのボタンを配置しています。
- [src/app/home/customers.ts](src/app/home/customers.ts): グリッドに表示するデータです。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```
