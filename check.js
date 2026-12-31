require("dotenv").config();
const axios = require("axios");
const { response } = require("express");

// check on file .env correct
if (process.env.CHAT_ID && process.env.BOT_TOKEN) {
    console.log("find env load chatid & bottoken successfully");
    console.log("1. CHAT_ID : ", process.env.CHAT_ID);
    console.log("2. BOT_TOKEN : ", process.env.BOT_TOKEN);
} else {
    console.log("Error loaded env file, please check again");
}

// Create function getTelegramBot() -> access username bot
async function getTelegramBot() {
    if (!process.env.BOT_TOKEN) {
        console.error("Missing BOT_TOKEN in .env");
        return;
    }
    try {
        const response = await axios.get(`https://api.telegram.org/bot${process.env.BOT_TOKEN}/getMe`);
        await axios.post
        (`
            https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`,
        {
            chat_id: process.env.CHAT_ID,
            text: "som kjey 10la sin s'aek sorng"
        }
    ).then(()=>{
            console.log("Telegram bot sent text successfully");
         })
        if (response.data.ok) {
            console.log("NodeJS connect to Telegram Bot successfully: ");
            console.log("Username Bot : ", response.data.result.username);
        }
    } catch (error) {
        console.error("Error connect to TelegramBot", error.response ? error.response.data : error.message);
    }
}

// call function getTelegramBot()

async function getTelegramBot() {
    try {
        const productid = 1,
            productname = "Coca cola",
            price = 2.50,
            quantity = 2800,
            decription = "Add Coca cola",
            create = "05-12-2026";

        const amount = price * quantity;

        const formatid = productid.toString().padStart(3, 0);

        const USDollar = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        });

        const message = `
<b>===========Product Information===========</b>
1. Product Id : ${formatid}
2. Product name : <b>${productname}</b>
3. Price : <u>${USDollar.format(price)}</u>
4. Quantity : <s>${quantity} units</s>
5. Amount : <i>${USDollar.format(amount)}</i>
6. Description : <a href= "https://www.coca-cola.com/">${decription}</a>
7. Created : <code>${create}</code>
<b><i>=============End of Product==============</i></b>
`;

        const response = await axios.post(
            `https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`,
            {
                chat_id: process.env.CHAT_ID,
                text: message,
                parse_mode: "HTML"
            }
        );

        if (response.data.ok) {
            console.log("Message sent successfully");
        }

    } catch (error) {
        console.error("Error fetching telegram bot information", error);
    }
}

getTelegramBot();
