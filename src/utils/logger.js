const fs = require('fs');
const path = require('path');

const logFilePath = path.join(__dirname, 'logs.txt');

function logInfo(message) {
    const logMessage = `[INFO] ${new Date().toISOString()}: ${message}`;
    console.log(logMessage);
    fs.appendFileSync(logFilePath, logMessage + '\n');
}

function logError(message) {
    const logMessage = `[ERROR] ${new Date().toISOString()}: ${message}`;
    console.error(logMessage);
    fs.appendFileSync(logFilePath, logMessage + '\n');
}

function logWarning(message) {
    const logMessage = `[WARNING] ${new Date().toISOString()}: ${message}`;
    console.warn(logMessage);
    fs.appendFileSync(logFilePath, logMessage + '\n');
}

module.exports = {
    log: logInfo,
    logInfo,
    logError,
    logWarning,
};