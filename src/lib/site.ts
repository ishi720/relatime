/**
 * サイトの公開 URL（例: https://example.com）。
 * ビルド時に環境変数 SITE_URL から取得する。
 */
export function getSiteUrl(): string {
  const url = process.env.SITE_URL;
  if (!url) {
    throw new Error(
      "環境変数 SITE_URL が設定されていません（例: SITE_URL=https://example.com）",
    );
  }
  return url.replace(/\/+$/, "");
}
