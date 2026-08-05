const Episode = require("../models/Episode");

exports.getAllEpisodes = async (req, res) => {
    try {

        const episodes = await Episode.find();

        res.status(200).json(episodes);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch episodes"
        });

    }
};

exports.getEpisodeById = async (req, res) => {
    try {

        const episode = await Episode.findOne({
            id: req.params.id
        });

        if (!episode) {
            return res.status(404).json({
                success: false,
                message: "Episode not found"
            });
        }

        res.status(200).json(episode);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server Error"
        });

    }
};

exports.createEpisode = async (req, res) => {

    try {

        const episode = await Episode.create(req.body);

        res.status(201).json(episode);

    } catch (error) {

        console.error(error);

        res.status(400).json({
            success: false,
            message: "Failed to create episode"
        });

    }

};

exports.getEpisodesBySeason = async (req, res) => {

    try {

        const season = parseInt(req.params.season);

        const episodes = await Episode.find({
            season: season
        });

        if (episodes.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No episodes found for this season"
            });
        }

        res.status(200).json(episodes);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch episodes"
        });

    }

};