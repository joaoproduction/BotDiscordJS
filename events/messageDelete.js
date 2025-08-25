const { EmbedBuilder } = require("discord.js");

module.exports = {
  name: "messageDelete",
  async execute(message, client) {
    if (!message.guild || !message.content) return;
    const { logChannelId } = require("../data/config.json");
    if (!logChannelId) return;

    const logChannel = message.guild.channels.cache.get(logChannelId);
    if (!logChannel) return;

    const embed = new EmbedBuilder()
      .setColor("Red")
      .setTitle("🗑️ Mensagem apagada")
      .addFields(
        { name: "👤 Autor", value: message.author?.tag || "Desconhecido", inline: true },
        { name: "📍 Canal", value: `${message.channel}`, inline: true },
        { name: "💬 Conteúdo", value: message.content || "Mensagem sem texto" }
      )
      .setTimestamp();

    logChannel.send({ embeds: [embed] });
  }
};
