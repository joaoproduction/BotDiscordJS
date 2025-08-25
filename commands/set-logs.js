const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require("discord.js");
const fs = require("fs");
const path = require("path");

const configPath = path.join(__dirname, "..", "data", "config.json");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("set-logs")
    .setDescription("Define o canal de logs do servidor.")
    .addChannelOption(option =>
      option.setName("canal").setDescription("Canal para logs").setRequired(true)
    )
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),

  async execute(interaction) {
    const canal = interaction.options.getChannel("canal");

    if (!fs.existsSync(configPath)) fs.writeFileSync(configPath, "{}");
    const config = JSON.parse(fs.readFileSync(configPath));

    config[interaction.guild.id] = { logs: canal.id };
    fs.writeFileSync(configPath, JSON.stringify(config, null, 2));

    const embed = new EmbedBuilder()
      .setColor("Purple")
      .setTitle("📌 Logs configurados")
      .setDescription(`Canal de logs definido como ${canal}`)
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  }
};
