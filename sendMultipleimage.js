
require("dotenv").config();

const axios = require("axios");
const path = require("path");
const fs = require("fs");
const FormData = require("form-data");

const Chat_id = process.env.CHAT_ID;
const BOT_TOKEN = process.env.BOT_TOKEN;
const API = `https://api.telegram.org/bot${BOT_TOKEN}`;

async function sendmutiple(Chat_id, ImageTrackList) {

    try {
        const form = new FormData();

        form.append("chat_id", Chat_id);

        const media = [];

        // Loop through all images
        ImageTrackList.forEach((imagepath, index) => {

            const filename = `photo${index}`;

            media.push({
                type: "photo",
                media: `attach://${filename}`
            });

            form.append(
                filename,
                fs.createReadStream(imagepath)
            );

        });

        // Append media array
        form.append("media", JSON.stringify(media));

        // Send multiple photos to Telegram
        const response = await axios.post(
            `${API}/sendMediaGroup`,
            form,
            {
                headers: form.getHeaders()
            }
        );

        console.log("Response:", response.data);
        console.log("Multiple photos sent successfully!");

    } catch (error) {
        console.log(
            "Error occurred while sending the images:", 
        );
    }
}

// Image Folder
const list = [
    path.join(__dirname, "photo", "1.jpg"),
    path.join(__dirname, "photo", "2.jpg"),
    path.join(__dirname, "photo", "3.jpg")
];

// Check image files
list.forEach(imagepath => {

    if (!fs.existsSync(imagepath)) {
        console.error(`Image file ${imagepath} does not exist`);
        process.exit(1);
    }

});

// Call function
sendmutiple(Chat_id, list);
