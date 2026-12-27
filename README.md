# Momoning taomlari 2 — Telegram Bot

Node.js va Telegraf yordamida yozilgan oddiy Telegram bot. `/start` bosilganda foydalanuvchini ismi bilan kutib oladi va Web App'ni ochish tugmasini chiqaradi.

## Lokal ishga tushirish

1. Paketlarni o'rnating:
   ```bash
   npm install
   ```
2. `.env.example` faylidan nusxa olib `.env` nomlang va `BOT_TOKEN` qiymatini `@BotFather` bergan token bilan to'ldiring.
3. Botni ishga tushiring:
   ```bash
   npm start
   ```

## Render.com ga joylash

1. Loyihani GitHub repository'ga yuklang (`.env` fayli `.gitignore`da bor, u yuklanmaydi).
2. Render.com da **New -> Web Service** tanlang va repository'ni ulang.
3. Sozlamalar:
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: Free
4. **Environment Variables** bo'limiga qo'shing:
   - `BOT_TOKEN` — Telegram bot tokeni
   - `WEB_APP_URL` — `https://momonig-taomlari-2.vercel.app/` (ixtiyoriy, default qiymat ham shu)
5. Deploy qiling. Render sizga `https://sizning-botingiz.onrender.com` ko'rinishida URL beradi.

## UptimeRobot ulash (5 daqiqada ping)

1. UptimeRobot.com saytida **Add New Monitor** bosing.
2. **Monitor Type**: `HTTP(s)`
3. **URL**: `https://sizning-botingiz.onrender.com/health`
4. **Monitoring Interval**: `5 minutes`
5. Saqlang.
