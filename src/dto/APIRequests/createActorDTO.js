class CreateActorDTO {
  constructor({ actor_name, actor_description }) {
    if (!actor_name) {
      throw new Error("actor_name is required");
    }

    this.actor_name = actor_name;
    this.actor_description = actor_description;
  }
}

module.exports = CreateActorDTO;
