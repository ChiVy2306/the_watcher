require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');
const { token } = require('./config/config');
const ready = require('./events/ready');
const messageCreate = require('./events/messageCreate');
const presenceUpdate = require('./events/presenceUpdate');
const guildMemberUpdate = require('./events/guildMemberUpdate');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildPresences,
        GatewayIntentBits.MessageContent
    ]
});

client.once('ready', ready);
client.on('messageCreate', messageCreate);
client.on('presenceUpdate', presenceUpdate);
client.on('guildMemberUpdate', guildMemberUpdate);

client.login(token);