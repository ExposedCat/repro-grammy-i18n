import { Bot, Context, session, SessionFlavor } from "grammy";
import { I18n, I18nFlavor } from "@grammyjs/i18n";

export type CustomContext = Context & I18nFlavor & SessionFlavor<{}>;

const bot = new Bot<CustomContext>(Deno.env.get("TOKEN")!);
const i18n = new I18n({
	directory: "locales",
	defaultLocale: "en",
	useSession: true
});

bot.use(session({ initial: () => ({}) }))
bot.use(i18n);

bot.command("start", (ctx) => {
	ctx.reply("/oneline /multiline /mixedline");
});

bot.hears(/^\/(?:one|multi|mixed)line$/, async (ctx) => {
	console.log(ctx.match)
	await ctx.reply(ctx.t(ctx.match[0].replace("/", "")));
});

bot.start()
