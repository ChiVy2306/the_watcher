const logger = require('../utils/logger');
const dataStore = require('../utils/dataStore');

module.exports = (oldMember, newMember) => {
    // Skip bots
    if (newMember.user.bot) return;

    // Check if avatar changed
    if (oldMember.user.avatar !== newMember.user.avatar) {
        const avatarURL = newMember.user.displayAvatarURL({ dynamic: true, size: 256 });
        logger.log(`Avatar changed for ${newMember.user.tag}: ${avatarURL}`);

        // Update data store
        dataStore.updateUser(newMember.user.id, {
            userId: newMember.user.id,
            username: newMember.user.username,
            tag: newMember.user.tag,
            avatarURL: avatarURL
        });
    }

    // Check if nickname changed
    if (oldMember.nickname !== newMember.nickname) {
        logger.log(`Nickname changed: ${oldMember.nickname} -> ${newMember.nickname}`);

        dataStore.updateUser(newMember.user.id, {
            nickname: newMember.nickname
        });
    }
};
