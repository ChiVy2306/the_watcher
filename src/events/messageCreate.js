const pingCommand = require('../commands/ping');
const usersCommand = require('../commands/users');

module.exports = (message) => {
    // Ignore messages from bots
    if (message.author.bot) return;

    // Check if the message starts with the command prefix
    const prefix = '!';
    if (!message.content.startsWith(prefix)) return;

    // Extract the command name and arguments
    const args = message.content.slice(prefix.length).trim().split(/ +/);
    const commandName = args.shift().toLowerCase();

    // Handle commands
    if (commandName === 'ping') {
        pingCommand.execute(message);
    } else if (commandName === 'users') {
        usersCommand.execute(message);
    }

    // Add more command handling logic here as needed
};