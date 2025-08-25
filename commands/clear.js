const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
      .setName("clear")
          .setDescription("Apaga mensagens de um canal.")
              .addIntegerOption(option =>
                    option.setName("quantidade").setDescription("Número de mensagens para apagar").setRequired(true)
                        )
                            .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),

                              async execute(interaction) {
                                  const quantidade = interaction.options.getInteger("quantidade");

                                      if (quantidade < 1 || quantidade > 100) {
                                            return interaction.reply({ content: "❌ Escolha entre **1 e 100** mensagens.", ephemeral: true });
                                                }

                                                    await interaction.channel.bulkDelete(quantidade, true);

                                                        const embed = new EmbedBuilder()
                                                              .setColor("Blue")
                                                                    .setTitle("🧹 Mensagens apagadas")
                                                                          .setDescription(`Foram apagadas **${quantidade}** mensagens por ${interaction.user}.`)
                                                                                .setTimestamp();

                                                                                    await interaction.reply({ embeds: [embed] });
                                                                                      }};