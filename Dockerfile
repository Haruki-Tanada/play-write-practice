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

# デフォルトコマンド：テスト実行＋HTMLレポート出力
CMD ["npx", "playwright", "test", "--reporter=html"]


