const { pool } = require("../config/db");

const getProfile = async (req, res, next) => {
  try {
    const userId = req.user.id;

    // Never include password in profile response.
    const userResult = await pool.query(
      `
      SELECT id, name, email, created_at
      FROM users
      WHERE id = $1
      `,
      [userId],
    );

    if (userResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      user: userResult.rows[0],
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getProfile,
};
