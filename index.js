const { Client, GatewayIntentBits, Collection, Events, REST, Routes } = require("discord.js");
const fs = require("fs");
const path = require("path");
const config = require('./data/config.json'); // aqui você deixa seu token e clientId

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent]
});

client.commands = new Collection();

// 📂 Carregar comandos da pasta /commands
const commands = [];
const commandsPath = path.join(__dirname, "commands");
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith(".js"));

for (const file of commandFiles) {
  const filePath = path.join(commandsPath, file);
  const command = require(filePath);
  if ("data" in command && "execute" in command) {
    client.commands.set(command.data.name, command);
    commands.push(command.data.toJSON());
  } else {
    console.log(`⚠️ O comando em ${filePath} está faltando "data" ou "execute".`);
  }
}

// 🚀 Registrar comandos na API do Discord
const rest = new REST({ version: "10" }).setToken(config.token);

(async () => {
  try {
    console.log("🔄 Atualizando comandos...");
    await rest.put(Routes.applicationCommands(config.clientId), { body: commands });
    console.log("✅ Comandos registrados com sucesso!");
  } catch (error) {
    console.error(error);
  }
})();

// 🤖 Quando o bot entrar online
client.once(Events.ClientReady, c => {
  console.log(`✅ Bot logado como ${c.user.tag}`);
});

// 🎯 Executar comandos Slash
client.on(Events.InteractionCreate, async interaction => {
  if (!interaction.isChatInputCommand()) return;

  const command = client.commands.get(interaction.commandName);
  if (!command) {
    console.error(`❌ Comando não encontrado: ${interaction.commandName}`);
    return;
  }

  try {
    await command.execute(interaction);
  } catch (error) {
    console.error(error);
    if (interaction.replied || interaction.deferred) {
      await interaction.followUp({ content: "❌ Ocorreu um erro ao executar este comando.", ephemeral: true });
    } else {
      await interaction.reply({ content: "❌ Ocorreu um erro ao executar este comando.", ephemeral: true });
    }
  }
});

// 🔑 Login
client.login(config.token);
                     