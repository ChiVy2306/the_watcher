// In-memory data store for user information
const usersData = new Map();

module.exports = {
    // Update user data
    updateUser(userId, data) {
        const existingData = usersData.get(userId) || {};
        usersData.set(userId, {
            ...existingData,
            ...data,
            lastUpdated: new Date().toISOString()
        });
    },

    // Get a specific user
    getUser(userId) {
        return usersData.get(userId);
    },

    // Get all users
    getAllUsers() {
        return Array.from(usersData.values());
    },

    // Get users as object with userId as key
    getAllUsersObject() {
        const obj = {};
        usersData.forEach((value, key) => {
            obj[key] = value;
        });
        return obj;
    },

    // Clear all data
    clear() {
        usersData.clear();
    }
};
