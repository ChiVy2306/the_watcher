const logger = require('../utils/logger');
const dataStore = require('../utils/dataStore');

module.exports = (oldPresence, newPresence) => {
    // Get user information
    const user = newPresence.user;

    // Skip bots
    if (user.bot) return;

    // Get status (online, idle, dnd, offline)
    const status = newPresence.status;

    // Get avatar URL
    const avatarURL = user.displayAvatarURL({ dynamic: true, size: 256 });

    // Get activities (custom status, playing games, etc.)
    const activities = newPresence.activities;

    // Log the update
    logger.log(`User Update: ${user.tag} - Status: ${status}`);
    logger.log(`Avatar: ${avatarURL}`);

    if (activities.length > 0) {
        activities.forEach(activity => {
            logger.log(`Activity: ${activity.type} - ${activity.name}`);
        });
    }

    // Store data for API
    const userData = {
        userId: user.id,
        username: user.username,
        discriminator: user.discriminator,
        tag: user.tag,
        avatarURL: avatarURL,
        status: status,
        activities: activities.map(a => ({
            type: a.type,
            name: a.name,
            details: a.details,
            state: a.state
        }))
    };

    dataStore.updateUser(user.id, userData);
};
