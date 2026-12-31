
require("dotenv").config();

const axios = require("axios");
const FormData = require("form-data");
const fs = require("fs"); // fs = File System
const path = require("path");

const API = `https://api.telegram.org/bot${process.env.BOT_TOKEN}`;
const chatid = process.env.CHAT_ID;

async function sendoneimage(imagepath) {

    try {
        const form = new FormData();

        form.append("chat_id", chatid);

        form.append(
            "photo",
            fs.createReadStream(imagepath)
        );

        form.append(
            "caption",
            "នេះគឺជារូបភាព"
        );

        const response = await axios.post(
            `${API}/sendPhoto`,
            form,
            {
                headers: form.getHeaders()
            }
        );

        console.log(response.data);
        console.log("Image sent successfully");

    } catch (error) {
        console.log(
            "Error in sendoneimage:",
            error.response?.data || error.message
        );
    }
}

// Image path
const listimage = path.join(__dirname, "Photo", "1.jpg");

// Check image
if (!fs.existsSync(listimage)) {

    console.log("Image not found!");

} else {

    sendoneimage(listimage);

}
