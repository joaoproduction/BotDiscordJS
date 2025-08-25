const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const fs = require("fs");
const path = require("path");

const dataPath = path.join(__dirname, "..", "data", "warnings.json");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("ver-adv")
    .setDescription("Mostra as advertências de um usuário.")
    .addUserOption(option =>
      option.setName("usuário").setDescription("Usuário para ver advertências").setRequired(true)
    ),

  async execute(interaction) {
    const user = interaction.options.getUser("usuário");

    if (!fs.existsSync(dataPath)) fs.writeFileSync(dataPath, "{}");
    const warnings = JSON.parse(fs.readFileSync(dataPath));
    const userWarnings = warnings[user.id] || [];

    const embed = new EmbedBuilder()
      .setColor(userWarnings.length > 0 ? "Orange" : "Green")
      .setTitle(`📑 Advertências de ${user.tag}`)
      .setDescription(
        userWarnings.length > 0
          ? userWarnings.map((w, i) => `**${i + 1}.** ${w.motivo} *(por ${w.staff} em ${new Date(w.date).toLocaleString()})*`).join("\n")
          : "✅ Nenhuma advertência registrada."
      )
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  }
};
