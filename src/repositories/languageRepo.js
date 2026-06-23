const db = require("../config/db");

const createLanguage = (languageData, callback) => {
  const query = ` INSERT INTO t_movie_language_master
    (language_name, language_key)
    VALUES (?, ?)`;
  db.query(
    query,
    [languageData.language_name, languageData.language_key],
    callback,
  );
};

module.exports = { createLanguage };
