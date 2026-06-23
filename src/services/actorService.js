const actorRepo = require("../repositories/actorRepo");

const addActor = (actorData, callback) => {
  actorRepo.createActor(actorData, callback);
};

module.exports = {
  addActor,
};
