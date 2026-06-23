const languageRepo = require("../repositories/languageRepo");

const addLanguage = (languageData, callback) => {
  languageRepo.createLanguage(languageData, callback);
};

module.exports = {
  addLanguage,
};
