
require("dotenv").config();
const axios = require("axios");

const API = `https://api.telegram.org/bot${process.env.BOT_TOKEN}`;

let offset = 0;

async function runbotreply() {
    try {
        const response = await axios.get(`${API}/getUpdates`, {
            params: {
                offset: offset,
                timeout: 30
            },
            timeout: 35000
        });

        for (const u of response.data.result) {
            offset = u.update_id + 1;

            if (u.message?.text) {
                const chatid = u.message.chat.id;
                const text = u.message.text.toLowerCase().trim();

                let reply = "I don't understand ur word!";

                if (text == "hi")
                    reply = "hello";
                else if (text == "do you love me?")
                    reply = "Of course";
                else if (text == "do you miss me?")
                    reply = "Yes, I do";
                else if (text == "can we back?")
                    reply = "No";

                const sendresponse = await axios.post(`${API}/sendMessage`, {
                    chat_id: Number(chatid),
                    text: reply
                });

                console.log("Message sent:", sendresponse.data.ok);
                console.log("Chat Id:", chatid);
                console.log("Reply:", reply);
            }
        }

    } catch (error) {
        console.log("Error bot reply:", error.message);
    }

    setTimeout(runbotreply, 10000);
}

runbotreply();
