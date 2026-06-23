const db = require("../config/db");

const createActor = (actorData, callback) => {
  const query = `
  INSERT INTO t_movie_actor_master(actor_name, actor_description)
  VALUES (?, ?)
`;
  db.query(
    query,
    [actorData.actor_name, actorData.actor_description],
    callback,
  );
};

module.exports = {
  createActor,
};
