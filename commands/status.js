const { SlashCommandBuilder } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
      .setName("status")
          .setDescription("Altera o status do bot.")
              .addStringOption(option =>
                    option.setName("texto").setDescription("Novo status do bot").setRequired(true)
                        ),

                          async execute(interaction) {
                              const texto = interaction.options.getString("texto");
                                  interaction.client.user.setPresence({
                                        activities: [{ name: texto }],
                                              status: "online"
                                                  });

                                                      await interaction.reply(`✅ Status alterado para: **${texto}**`);
                                                        }
                                                        };
                                                        