const { EmbedBuilder } = require("discord.js");
const { logChannelId } = require("../data/config.json");

module.exports = {
  name: "userUpdate",
    async execute(oldUser, newUser) {
        // Avatar mudou
            if (oldUser.avatar !== newUser.avatar) {
                  const embed = new EmbedBuilder()
                          .setColor("Blue")
                                  .setTitle("🖼️ Avatar Alterado")
                                          .setDescription(`O usuário **${newUser.tag}** alterou o avatar.`)
                                                  .setThumbnail(newUser.displayAvatarURL({ dynamic: true }))
                                                          .setFooter({ text: "Sistema de Logs" })
                                                                  .setTimestamp();

                                                                        const logChannel = newUser.client.guilds.cache
                                                                                .map(g => g.channels.cache.get(logChannelId))
                                                                                        .find(c => c); // pega o canal válido em algum servidor

                                                                                              if (logChannel) logChannel.send({ embeds: [embed] });
                                                                                                  }

                                                                                                      // Nome de usuário mudou
                                                                                                          if (oldUser.username !== newUser.username) {
                                                                                                                const embed = new EmbedBuilder()
                                                                                                                        .setColor("Yellow")
                                                                                                                                .setTitle("✏️ Nome Alterado")
                                                                                                                                        .addFields(
                                                                                                                                                  { name: "Antes", value: oldUser.username, inline: true },
                                                                                                                                                            { name: "Depois", value: newUser.username, inline: true }
                                                                                                                                                                    )
                                                                                                                                                                            .setFooter({ text: "Sistema de Logs" })
                                                                                                                                                                                    .setTimestamp();

                                                                                                                                                                                          const logChannel = newUser.client.guilds.cache
                                                                                                                                                                                                  .map(g => g.channels.cache.get(logChannelId))
                                                                                                                                                                                                          .find(c => c);

                                                                                                                                                                                                                if (logChannel) logChannel.send({ embeds: [embed] });
                                                                                                                                                                                                                    }
                                                                                                                                                                                                                      }
                                                                                                                                                                                                                      };
                                                                                                                                                                                                                      