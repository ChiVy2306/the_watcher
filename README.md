# Discord Bot

This is a simple Discord bot built using Node.js. It serves as a template for creating your own Discord bots with basic command handling and event management.

## Project Structure

```
discord-bot
├── src
│   ├── index.js          # Entry point of the bot
│   ├── commands          # Directory for command handlers
│   │   └── ping.js      # Ping command handler
│   ├── events            # Directory for event handlers
│   │   ├── ready.js      # Ready event handler
│   │   └── messageCreate.js # Message create event handler
│   ├── utils             # Directory for utility functions
│   │   └── logger.js     # Logger utility
│   └── config            # Directory for configuration files
│       └── config.js     # Bot configuration
├── package.json          # NPM package configuration
└── README.md             # Project documentation
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd discord-bot
   ```

3. Install the dependencies:
   ```
   npm install
   ```

## Usage

1. Set up your bot token and other configuration settings in `src/config/config.js`.

2. Run the bot:
   ```
   node src/index.js
   ```

## Commands

- **ping**: Responds with "pong" when the command is invoked.

## Contributing

Feel free to submit issues or pull requests to improve the bot!