const express = require("express");

const router = express.Router();

const episodeController = require("../controllers/episodeController");

router.get("/api/episodes", episodeController.getAllEpisodes);

router.get("/api/episodes/season/:season", episodeController.getEpisodesBySeason);

router.get("/api/episodes/:id", episodeController.getEpisodeById);

router.post("/api/episodes", episodeController.createEpisode);

module.exports = router;