const path = require('path');
const {
  ModalBuilder,
  TextInputBuilder,
  TextInputStyle,
  ActionRowBuilder,
  AttachmentBuilder,
} = require('discord.js');
const store = require('./store');
const { buildListMessage } = require('./listView');

const BANNER_PATH = path.join(__dirname, '..', 'assets', 'banner.png');

async function handleInteraction(interaction) {
  if (interaction.isChatInputCommand() && interaction.commandName === 'grocery') {
    const guild = store.getList(interaction.guildId);
    const banner = new AttachmentBuilder(BANNER_PATH, { name: 'banner.png' });
    await interaction.reply({ ...buildListMessage(guild, 0), files: [banner] });
    return;
  }

  if (interaction.isButton()) {
    const [action, arg] = interaction.customId.split(':');

    if (action === 'add') {
      const modal = new ModalBuilder().setCustomId('add_item_modal').setTitle('Add Grocery Item');
      const nameInput = new TextInputBuilder()
        .setCustomId('item_name')
        .setLabel('Item name')
        .setStyle(TextInputStyle.Short)
        .setMaxLength(80)
        .setRequired(true);
      modal.addComponents(new ActionRowBuilder().addComponents(nameInput));
      await interaction.showModal(modal);
      return;
    }

    if (action === 'name') {
      await interaction.deferUpdate();
      return;
    }

    if (action === 'rm') {
      const guild = store.removeItem(interaction.guildId, Number(arg));
      await interaction.update(buildListMessage(guild, 0));
      return;
    }

    if (action === 'page') {
      const guild = store.getList(interaction.guildId);
      await interaction.update(buildListMessage(guild, Number(arg)));
      return;
    }
  }

  if (interaction.isModalSubmit() && interaction.customId === 'add_item_modal') {
    const name = interaction.fields.getTextInputValue('item_name').trim();
    if (name) {
      store.addItem(interaction.guildId, name);
    }
    const guild = store.getList(interaction.guildId);
    await interaction.update(buildListMessage(guild, 0));
  }
}

module.exports = { handleInteraction };
