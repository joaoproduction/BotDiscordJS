const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
      .setName("unlock")
          .setDescription("Destranca o canal atual.")
              .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels),

                async execute(interaction) {
                    const channel = interaction.channel;

                        await channel.permissionOverwrites.edit(interaction.guild.roles.everyone, { SendMessages: true });

                            const embed = new EmbedBuilder()
                                  .setColor("Green")
                                        .setTitle("🔓 Canal destrancado")
                                              .setDescription(`Canal ${channel} foi destrancado por ${interaction.user}.`)
                                                    .setTimestamp();

                                                        await interaction.reply({ embeds: [embed] });
                                                          }
                                                          };
                                                          