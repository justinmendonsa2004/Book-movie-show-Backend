class CreateLanguageDTO {
  constructor({ language_name, language_key }) {
    if (!language_name) {
      throw new Error("language_name is required");
    }
    if (!language_key) {
      throw new Error("language_name is required");
    }

    this.language_name = language_name;
    this.language_key = language_key;
  }
}
module.exports = CreateLanguageDTO;
