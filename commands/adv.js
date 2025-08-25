const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const fs = require("fs");
const path = require("path");

const dataPath = path.join(__dirname, "..", "data", "warnings.json");

module.exports = {
  data: new SlashCommandBuilder()
      .setName("adv")
          .setDescription("Adverte um usuário.")
              .addUserOption(option =>
                    option.setName("usuário").setDescription("Usuário a ser advertido").setRequired(true)
                        )
                            .addStringOption(option =>
                                  option.setName("motivo").setDescription("Motivo da advertência").setRequired(true)
                                      ),

                                        async execute(interaction) {
                                            const user = interaction.options.getUser("usuário");
                                                const motivo = interaction.options.getString("motivo");

                                                    // Garantir arquivo de dados
                                                        if (!fs.existsSync(dataPath)) fs.writeFileSync(dataPath, "{}");
                                                            const warnings = JSON.parse(fs.readFileSync(dataPath));

                                                                if (!warnings[user.id]) warnings[user.id] = [];
                                                                    warnings[user.id].push({
                                                                          staff: interaction.user.tag,
                                                                                motivo,
                                                                                      date: new Date().toISOString()
                                                                                          });

                                                                                              fs.writeFileSync(dataPath, JSON.stringify(warnings, null, 2));

                                                                                                  const embed = new EmbedBuilder()
                                                                                                        .setColor("Red")
                                                                                                              .setTitle("🚨 Advertência Registrada")
                                                                                                                    .setDescription(`**Usuário:** ${user}\n**Staff:** ${interaction.user}\n**Motivo:** ${motivo}`)
                                                                                                                          .setFooter({ text: `Total de advertências: ${warnings[user.id].length}` })
                                                                                                                                .setTimestamp();

                                                                                                                                    await interaction.reply({ embeds: [embed] });
                                                                                                                                      }
                                                                                                                                      };