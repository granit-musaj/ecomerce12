# E-Shop — Deploy live (Vercel + Render)

## 1. Backend (Render) — bëje SË PARI

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/granit-musaj/ecomerce12)

Pas deploy-it, kopjo URL-n e backend-it, p.sh. `https://ecomerce12-api.onrender.com`

## 2. Frontend (Vercel)

1. Hap: https://vercel.com/new/clone?repository-url=https://github.com/granit-musaj/ecomerce12
2. **Root Directory:** `client`
3. **Environment Variable:**
   - Name: `REACT_APP_API_URL`
   - Value: `https://ecomerce12-api.onrender.com/api` (URL-ja jote e Render + `/api`)
4. Kliko **Deploy**

## 3. Lidh backend me frontend

Në **Render Dashboard** → service → **Environment** → shto:

```
CLIENT_URL=https://emri-yt.vercel.app
```

(URL e saktë që Vercel të jep pas deploy-it)

## 4. Google Search Console

https://search.google.com/search-console → shto URL-n e Vercel → Request Indexing

---

**Lokal:** `npm run dev` ose `.\start-all.ps1`
