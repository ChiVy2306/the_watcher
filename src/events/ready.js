const dataStore = require('../utils/dataStore');
const { startServer } = require('../api/server');
const fetch = require('node-fetch');

module.exports = async (client) => {
    console.log(`Logged in as ${client.user.tag}!`);

    // Start API server
    startServer();

    // Populate initial user data from all guilds
    for (const guild of client.guilds.cache.values()) {
        await guild.members.fetch();

        let humanCount = 0;
        guild.members.cache.forEach(member => {
            const user = member.user;

            // Skip bots
            if (user.bot) return;

            humanCount++;
            const presence = member.presence;

            const userData = {
                userId: user.id,
                username: user.username,
                discriminator: user.discriminator,
                tag: user.tag,
                avatarURL: user.displayAvatarURL({ dynamic: true, size: 256 }),
                status: presence ? presence.status : 'offline',
                activities: presence ? presence.activities.map(a => ({
                    type: a.type,
                    name: a.name,
                    details: a.details,
                    state: a.state
                })) : []
            };

            dataStore.updateUser(user.id, userData);
        });

        console.log(`📊 Loaded ${humanCount} human members from ${guild.name} (${guild.members.cache.size} total)`);
    }

    // Self-ping to keep Render awake (pings every 14 minutes)
    const RENDER_URL = process.env.RENDER_URL; // We'll add this to .env
    if (RENDER_URL) {
        setInterval(async () => {
            try {
                const response = await fetch(`${RENDER_URL}/api/health`);
                if (response.ok) {
                    console.log('✅ Self-ping successful - keeping Render awake');
                }
            } catch (error) {
                console.log('⚠️ Self-ping failed:', error.message);
            }
        }, 14 * 60 * 1000); // 14 minutes
        console.log('🔔 Self-ping enabled - will ping every 14 minutes');
    } else {
        console.log('ℹ️ Self-ping disabled (no RENDER_URL set)');
    }
};