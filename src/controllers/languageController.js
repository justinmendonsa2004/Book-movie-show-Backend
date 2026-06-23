const languageService = require("../services/languageService");
const CreateLanguageDTO = require("../dto/APIRequests/createLanguageDTO");

const addLanguage = (req, res) => {
  try {
    const languageRequest = new CreateLanguageDTO(req.body);

    languageService.addLanguage(languageRequest, (err, result) => {
      if (err) {
        return res.status(500).json({
          error: err.message,
        });
      }

      res.status(201).json({
        message: "Language added successfully",
        id: result.insertId,
      });
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message,
    });
  }
};

module.exports = {
  addLanguage,
};
