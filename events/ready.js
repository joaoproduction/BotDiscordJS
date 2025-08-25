const { REST, Routes } = require("discord.js");
const { guildId, token } = require("../data/config.json");
const fs = require("fs");
const path = require("path");

module.exports = {
  name: "ready",
    once: true,
      async execute(client) {
          console.log(`✅ Bot logado como ${client.user.tag}`);

              const commands = [];
                  const commandFiles = fs.readdirSync(path.join(__dirname, "../commands")).filter(file => file.endsWith(".js"));

                      for (const file of commandFiles) {
                            const command = require(`../commands/${file}`);
                                  commands.push(command.data.toJSON());
                                      }

                                          const rest = new REST({ version: "10" }).setToken(token);

                                              try {
                                                    await rest.put(Routes.applicationGuildCommands(client.user.id, guildId), { body: commands });
                                                          console.log("📌 Slash commands registrados!");
                                                              } catch (error) {
                                                                    console.error(error);
                                                                        }
                                                                          }
                                                                          };
                                                                          