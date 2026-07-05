require('dotenv').config();
const { Telegraf } = require('telegraf');
const { HttpsProxyAgent } = require('https-proxy-agent');

// Tizimdagi proksini olish
const proxy = process.env.HTTPS_PROXY || process.env.https_proxy || 'http://127.0.0.1:18080';

const bot = new Telegraf(process.env.BOT_TOKEN, {
    telegram: {
        agent: new HttpsProxyAgent(proxy)
    }
});

bot.start((ctx) => {
    ctx.reply('Salom! Men sizning yangi Telegram botingizman. Qanday yordam bera olaman?');
});

bot.help((ctx) => {
    ctx.reply('Sizga yordam kerak bo\'lsa, menga xabar yozing.');
});

bot.on('text', (ctx) => {
    ctx.reply(`Siz shunday yozdingiz: ${ctx.message.text}`);
});

bot.telegram.getMe().then((botInfo) => {
    console.log(`Bot muvaffaqiyatli ulandi! Username: @${botInfo.username}`);
}).catch(console.error);

console.log('Bot ishga tushirilmoqda...');
bot.launch().catch((err) => {
    console.error('Ishga tushishda xatolik:', err);
});

// Enable graceful stop
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
