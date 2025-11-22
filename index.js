const TelegramApi = require("node-telegram-bot-api");
const { gameOptions, againOptions } = require("./options");

require("dotenv").config();
const token = process.env.BOT_TOKEN;

const bot = new TelegramApi(token, { polling: true });

const chats = {};

const startGame = async (chatId) => {
  await bot.sendMessage(
    chatId,
    "I will generate a number between 0 and 9, try to guess it!"
  );
  const randomNumber = Math.floor(Math.random() * 10);
  chats[chatId] = randomNumber;
  await bot.sendMessage(chatId, "Guess the number", gameOptions);
};

const start = () => {
  bot.setMyCommands([
    { command: "/start", description: "Start the bot" },
    { command: "/info", description: "Get info about the bot" },
    { command: "/game", description: "Play a guessing game" },
  ]);

  bot.on("message", async (msg) => {
    const text = msg.text;
    const chatId = msg.chat.id;
    const user_name = msg.from.first_name;

    if (text === "/start") {
      await bot.sendSticker(chatId, "coding-programmer.webp");
      return bot.sendMessage(chatId, `Welcome to the bot!`);
    }
    if (text === "/info") {
      return bot.sendMessage(chatId, `This is a simple Telegram bot.`);
    }
    if (text === "/game") {
      return startGame(chatId);
    }
    return bot.sendMessage(
      chatId,
      `I don' understand you: ${user_name}, try again.`
    );
  });

  bot.on("callback_query", async (msg) => {
    const data = msg.data;
    const chatId = msg.message.chat.id;
    if (data === "/again") {
      return startGame(chatId);
    }
    if (data == chats[chatId]) {
      return bot.sendMessage(
        chatId,
        `Congratulations! You guessed the number ${chats[chatId]} correctly!`,
        againOptions
      );
    } else {
      return bot.sendMessage(
        chatId,
        `Unfotunatelly, You haven't guesst. Try again!  The bot's number was ${chats[chatId]}.`,
        againOptions
      );
    }
    bot.sendMessage(chatId, `You selected the button: ${data}`);
  });
};

start();
