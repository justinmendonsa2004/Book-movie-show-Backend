const actorService = require("../services/actorService");
const CreateActorDTO = require("../dto/APIRequests/createActorDTO");

const addActor = (req, res) => {
  try {
    const actorRequest = new CreateActorDTO(req.body);

    actorService.addActor(actorRequest, (err, result) => {
      if (err) {
        return res.status(500).json({
          error: err.message,
        });
      }

      res.status(201).json({
        message: "Actor added successfully",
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
  addActor,
};
