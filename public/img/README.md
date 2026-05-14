# Villain images

Local fallback folder for villain portraits. Served at `/img/<id>.<ext>`
when `VITE_VILLAIN_IMAGE_BASE_URL` is not set.

## File names

Each file must be named exactly after the villain's `id` (defined in
`src/data/villains.ts`):

```
yeon-minjeong.png   # 연민정 / 왔다! 장보리
shin-aeri.png       # 신애리 / 아내의 유혹
shin-eunsoo.png     # 신은수 / 내 남자의 여자
cheon-seojin.png    # 천서진 / 펜트하우스
kim-jooyoung.png    # 김주영 / SKY 캐슬
park-yeonjin.png    # 박연진 / 더 글로리
yeo-dagyeong.png    # 여다경 / 부부의 세계
misil.png           # 미실 / 선덕여왕
```

Default extension is `.png`. To use a different extension, set
`VITE_VILLAIN_IMAGE_EXT` in `.env.local` (e.g. `webp`).

## Replacing images

1. Drop the new file at the same path / file name — the URL stays the same.
2. If the browser is caching the old image, bump `VITE_VILLAIN_IMAGE_VERSION`
   (any string) in `.env.local`. This appends `?v=...` to the URL.

## Using a remote backend (recommended for production)

Set in `.env.local`:

```
VITE_VILLAIN_IMAGE_BASE_URL=https://<project>.supabase.co/storage/v1/object/public/villains/
```

The URL pattern becomes `${BASE_URL}${id}.${EXT}` — replacing an image on
the backend with the same file name is enough to update the site.
