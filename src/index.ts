import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({event, say}) => {
        if(event.channel === process.env.CHANNEL_ID) {
            await say(`Hello, <@${event.user}>! Orange you glad you're here?`)
        }
    });

    app.message('apple juice', async ({ message, say }) => {
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'file_share' ||
            message.subtype === 'thread_broadcast'
        ) {
            await say(`Orange juice is better.`);
        }
    });

    app.message('apple juice', async ({ message, say }) => {
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'file_share' ||
            message.subtype === 'thread_broadcast'
        ) {
            await say(`Orange juice is better.`);
        }
    });

    app.message('Apple juice', async ({ message, say }) => {
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'file_share' ||
            message.subtype === 'thread_broadcast'
        ) {
            await say(`Orange juice is better.`);
        }
    });

    app.message('I like orange juice', async ({ message, say }) => {
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'file_share' ||
            message.subtype === 'thread_broadcast'
        ) {
            await say(`It's the best!`);
        }
    });

    app.command('/orangebot-orangefact', async ({ command, ack, respond }) => {
        await ack();

        await respond(`Oranges originated around 4000 BC in Southeast Asia.`);
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack bot is running!');
})();
