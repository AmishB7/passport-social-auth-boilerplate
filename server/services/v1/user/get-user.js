const { User } = require('../../../models');
/**
 * Gets a user by ID.
 * @param {number} id - The ID of the user to retrieve.
 * @returns {Promise<object>} - A promise that resolves with the user object containing the user's information.
 */
module.exports = async (id) => {
  /**
   * Finds a user by ID.
   * @param {number} id - The ID of the user to retrieve.
   * @returns {Promise<object|null>} - A promise that resolves with the user object containing the user's information, or null if the user does not exist.
   */
  const user = await User.findByPk(id);
  return user;
};
