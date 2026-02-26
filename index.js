const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers
    ]
});

const TOKEN = process.env.TOKEN;
const TOKEN = "MTQ3NjQ4Mjc4Mjg3NTIyMjA4OA.GpTc3o.HYwmNiaYsx0njJ-2g5aJRUXdyzftvfOb2anKk0";
const CHANNEL_ID = "1464950181463195732";
const ADD_ROLE_ID = "1464951039726714982";
const REMOVE_ROLE_ID = "1464950275101036638";

client.on("ready", () => {
    console.log(`Logged in as ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {
    if (message.author.bot) return;
    if (message.channel.id !== CHANNEL_ID) return;

    if (message.content.toLowerCase() === "wl") {
        const member = message.member;

        // Add WL role
        if (!member.roles.cache.has(ADD_ROLE_ID)) {
            await member.roles.add(ADD_ROLE_ID);
        }

        // Remove other role
        if (member.roles.cache.has(REMOVE_ROLE_ID)) {
            await member.roles.remove(REMOVE_ROLE_ID);
        }

        message.reply("Roles updated.");
    }
});

client.login(TOKEN);