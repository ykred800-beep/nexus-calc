# ネクサス計算機

デュエル・マスターズ《ボルメテウス・ホワイト・ドラゴン・ネクサス》の登場時能力で、山札の上4枚がすべて異なる名前になる確率を計算するツールです。

- 通常カードは同じカードが2枚以上、ツインパクトは3枚以上落ちたときに失敗として計算します。
- 公式アプリの「デッキシート」PDFを読み込めます。文字認識はブラウザの中で行い、データは外部に送信しません。
- 一度読み込んだ文字認識用のファイルは端末に保存され、2回目以降はすぐに読み込めます(オフラインでも動作します)。`tess/` のファイルを差し替えたときは `sw.js` の `V` の番号を上げてください。

「ネクサス計算機」は個人制作の非公式確率計算ツールです。
デュエル・マスターズのカードに関する著作権・商標権は各権利者に帰属します。
TM and © Wizards of the Coast / Shogakukan / WHC / ShoPro. © TOMY

## 使用しているライブラリ

- [Tesseract.js](https://github.com/naptha/tesseract.js) v5.1.1(Apache License 2.0)… `tess/tesseract.min.js`, `tess/worker.min.js`
- [tesseract.js-core](https://github.com/naptha/tesseract.js-core)(Apache License 2.0)… `tess/tesseract-core-*.wasm.js`
- 日本語学習データ jpn.traineddata(tessdata_best_int, Apache License 2.0)… `tess/jpn-data.js` にBase64で同梱
- [PDF.js](https://github.com/mozilla/pdf.js) v3.11.174(Apache License 2.0)… cdnjsから読み込み
