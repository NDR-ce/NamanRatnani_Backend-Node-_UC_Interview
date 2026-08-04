const axios = require("axios");

exports.home = (req, res) => {
    res.send("Welcome to Breaking Bad API");
};

exports.getShowDetails = async (req, res) => {
    try {
        const response = await axios.get(
            "https://api.tvmaze.com/singlesearch/shows?q=breaking%20bad"
        );

        const show = {
            id: response.data.id,
            name: response.data.name,
            genres: response.data.genres,
            rating: response.data.rating.average,
            premiered: response.data.premiered,
            summary: response.data.summary
        };

        res.status(200).json(show);
    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            success: false,
            message: "Failed to fetch show details"
        });
    }
};

exports.getEpisodes = async (req, res) => {
    try {
        const showResponse = await axios.get(
            "https://api.tvmaze.com/singlesearch/shows?q=breaking%20bad"
        );

        const showId = showResponse.data.id;

        const episodeResponse = await axios.get(
            `https://api.tvmaze.com/shows/${showId}/episodes`
        );

        const episodes = episodeResponse.data.map((episode) => ({
            id: episode.id,
            name: episode.name,
            season: episode.season,
            number: episode.number,
            airdate: episode.airdate,
            summary: episode.summary
        }));

        const search = req.query.search;

        if (search) {
            const filteredEpisodes = episodes.filter((episode) =>
                episode.name.toLowerCase().includes(search.toLowerCase())
            );

            return res.status(200).json(filteredEpisodes);
        }

        res.status(200).json(episodes);
    } catch (error) {
        console.error(error.message);

        res.status(500).json({
            success: false,
            message: "Failed to fetch episodes"
        });
    }
};