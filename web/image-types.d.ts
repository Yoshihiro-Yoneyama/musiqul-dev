// next-env.d.ts は next dev・next build が作り、git に入れていない（.gitignore）。
// CI の npm run build は next build より先に tsc を実行するので、画像の import の型をここで読み込む
/// <reference types="next/image-types/global" />
