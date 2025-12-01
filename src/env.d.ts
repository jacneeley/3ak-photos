/// <reference types="astro/client" />

interface ImportMetaEnv{
    readonly PUBLIC_IMG_DIR: string;
}

interface ImportMeta{
    readonly env: ImportMetaEnv;
}