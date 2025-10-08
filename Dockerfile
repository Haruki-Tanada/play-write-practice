# 最新のPlaywright公式イメージを使用
FROM mcr.microsoft.com/playwright:v1.55.1-jammy

# 作業ディレクトリ
WORKDIR /app

# 依存関係をコピー
COPY package*.json ./

# パッケージインストール
RUN npm ci

# ソースをコピー
COPY . .

# CI環境向け設定
ENV CI=1

# デフォルトコマンド：テスト実行＋HTMLレポート出力
CMD ["npx", "playwright", "test", "--reporter=html"]


