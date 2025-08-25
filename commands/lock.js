const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require("discord.js");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("lock")
    .setDescription("Tranca o canal atual.")
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels),

  async execute(interaction) {
    const channel = interaction.channel;

    await channel.permissionOverwrites.edit(interaction.guild.roles.everyone, { SendMessages: false });

    const embed = new EmbedBuilder()
      .setColor("Red")
      .setTitle("🔒 Canal trancado")
      .setDescription(`Canal ${channel} foi trancado por ${interaction.user}.`)
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  }
};
