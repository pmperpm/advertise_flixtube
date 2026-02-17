const express = require("express");
const path = require("path");

if (!process.env.PORT) {
    throw new Error("Please specify the port number for the HTTP server with the environment variable PORT.");
}

const PORT = process.env.PORT;

// Application entry point.
async function main() {
    const app = express();

    app.use(express.json());
    app.use(express.static(path.join(__dirname, "../public")));

    // HTTP GET route to retrieve advertisement data.
    app.get("/ads", async (req, res) => {
        const ads = [
            {
                name: "Shopee",
                url: "https://shopee.co.th",
                imageUrl: "/images/shopee.png",
                description: "Shop online at Shopee Thailand"
            },
            {
                name: "Lazada",
                url: "https://www.lazada.co.th",
                imageUrl: "/images/lazada.png",
                description: "Online shopping at Lazada Thailand"
            },
            {
                name: "Kaidee",
                url: "https://www.kaidee.com",
                imageUrl: "/images/kaidee.jpeg",
                description: "Buy and sell at Kaidee"
            }
        ];

        res.json({ ads });
    });

    app.listen(PORT, () => {
        console.log(`Microservice online`);
    });
}

main()
    .catch(err => {
        console.error("Microservice failed to start.");
        console.error(err && err.stack || err);
    });
