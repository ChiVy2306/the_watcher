const logger = require('../utils/logger');

module.exports = {
    name: 'users',
    description: 'Display all server members with their status and avatars',
    async execute(message) {
        const guild = message.guild;

        // Fetch all members
        await guild.members.fetch();

        const humanMembers = guild.members.cache.filter(m => !m.user.bot);

        logger.log(`\n=== SERVER MEMBERS INFO ===`);
        logger.log(`Total members: ${guild.memberCount}`);
        logger.log(`Human members: ${humanMembers.size}\n`);

        humanMembers.forEach(member => {
            const user = member.user;
            const presence = member.presence;

            logger.log(`------------------`);
            logger.log(`User: ${user.tag} (ID: ${user.id})`);
            logger.log(`Avatar: ${user.displayAvatarURL({ dynamic: true, size: 256 })}`);
            logger.log(`Status: ${presence ? presence.status : 'offline'}`);

            if (presence && presence.activities.length > 0) {
                presence.activities.forEach(activity => {
                    logger.log(`Activity: ${activity.type} - ${activity.name}`);
                    if (activity.details) logger.log(`  Details: ${activity.details}`);
                    if (activity.state) logger.log(`  State: ${activity.state}`);
                });
            }
        });

        logger.log(`\n=== END OF MEMBERS INFO ===\n`);

        message.reply(`Logged ${humanMembers.size} human members info! Check the console or logs.txt file.`);
    },
};
