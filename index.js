require('dotenv').config();
const http = require('http');
const { Telegraf, Markup } = require('telegraf');

const BOT_TOKEN = process.env.BOT_TOKEN;
const WEB_APP_URL = process.env.WEB_APP_URL || 'https://momonig-taomlari-2.vercel.app/';
const PORT = process.env.PORT || 3000;

if (!BOT_TOKEN) {
  console.error('Xatolik: BOT_TOKEN topilmadi. .env fayliga yoki Render Environment Variables ga BOT_TOKEN qo\'shing.');
  process.exit(1);
}

const bot = new Telegraf(BOT_TOKEN);

bot.start((ctx) => {
  const name = ctx.from?.first_name || 'Do\'stim';
  return ctx.reply(
    `${name}, xush kelibsiz Momoning taomlari 2 botiga!`,
    Markup.inlineKeyboard([
      [Markup.button.webApp('🍽 Ilovani ochish', WEB_APP_URL)],
    ])
  );
});

// UptimeRobot va Render uchun HTTP server (ping qabul qilish uchun)
const server = http.createServer((req, res) => {
  if (req.url === '/' || req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('OK - Momoning taomlari 2 boti ishlayapti');
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Topilmadi');
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`HTTP server ${PORT}-portda ishga tushdi`);
});

bot.launch()
  .then(() => {
    console.log('Bot muvaffaqiyatli ishga tushdi!');
  })
  .catch((err) => {
    console.error('Botni ishga tushirishda xatolik:', err);
    process.exit(1);
  });

// Xavfsiz to'xtatish
process.once('SIGINT', () => {
  bot.stop('SIGINT');
  server.close();
});
process.once('SIGTERM', () => {
  bot.stop('SIGTERM');
  server.close();
});
