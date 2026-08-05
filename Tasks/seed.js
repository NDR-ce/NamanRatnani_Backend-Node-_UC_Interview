require("dotenv").config();

const mongoose = require("mongoose");
const axios = require("axios");

const Episode = require("./models/Episode");

const connectDB = require("./config/db");

const seedDatabase = async () => {

    try {

        await connectDB();

        await Episode.deleteMany();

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

        await Episode.insertMany(episodes);

        console.log("Database Seeded Successfully");

        process.exit();

    } catch (error) {

        console.error(error);

        process.exit(1);

    }

};

seedDatabase();