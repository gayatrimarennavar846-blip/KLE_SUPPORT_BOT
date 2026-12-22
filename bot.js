const {Telegraf} = require('telegraf')
const apicall = require('./gemini')
const dotenv=require('dotenv')
dotenv.config()

const bot = new Telegraf(process.env.BOTTOKEN)

bot.start((ctx) => {
    ctx.reply('Hello, I am KLE Support Bot!')
})

bot.command('location',(ctx) => {
    ctx.replyWithLocation(15.5553, 73.7517)
})

bot.on('text',async (ctx)=>{
    let response = await apicall(ctx.message.text);
    ctx.reply(response)
})

bot.launch()
console.log('Bot is started!')