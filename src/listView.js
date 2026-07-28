const {
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
} = require('discord.js');

const ITEMS_PER_ROW = 2; // each item is a name button + remove button (4 buttons per row)
const ITEM_ROWS = 4; // leaves 1 row for global controls
const ITEMS_PER_PAGE = ITEMS_PER_ROW * ITEM_ROWS;

function truncate(str, max) {
  return str.length > max ? `${str.slice(0, max - 1)}…` : str;
}

function buildListMessage(guild, page = 0) {
  const items = guild.items;
  const pageCount = Math.max(1, Math.ceil(items.length / ITEMS_PER_PAGE));
  const clampedPage = Math.min(Math.max(page, 0), pageCount - 1);
  const start = clampedPage * ITEMS_PER_PAGE;
  const pageItems = items.slice(start, start + ITEMS_PER_PAGE);

  const embed = new EmbedBuilder()
    .setTitle('🛒 Grocery List')
    .setColor(0x57f287)
    .setFooter({ text: `Page ${clampedPage + 1} of ${pageCount} • ${items.length} item(s)` });

  embed.setDescription(
    items.length === 0
      ? 'The list is empty. Click **Add Item** to get started.'
      : 'Click an item below to remove it.'
  );

  const rows = [];

  // Item rows: 2 items per row — each a name button beside a red remove button
  for (let i = 0; i < pageItems.length; i += ITEMS_PER_ROW) {
    const row = new ActionRowBuilder();
    for (const item of pageItems.slice(i, i + ITEMS_PER_ROW)) {
      row.addComponents(
        new ButtonBuilder()
          .setCustomId(`name:${item.id}`)
          .setLabel(truncate(item.name, 32))
          .setStyle(ButtonStyle.Primary),
        new ButtonBuilder()
          .setCustomId(`rm:${item.id}`)
          .setLabel('✕')
          .setStyle(ButtonStyle.Danger)
      );
    }
    rows.push(row);
  }

  // Global controls row
  const controls = new ActionRowBuilder().addComponents(
    new ButtonBuilder().setCustomId('add').setLabel('Add Item').setEmoji('➕').setStyle(ButtonStyle.Success)
  );

  if (pageCount > 1) {
    controls.addComponents(
      new ButtonBuilder()
        .setCustomId(`page:${clampedPage - 1}`)
        .setLabel('Prev')
        .setEmoji('◀️')
        .setStyle(ButtonStyle.Secondary)
        .setDisabled(clampedPage === 0),
      new ButtonBuilder()
        .setCustomId(`page:${clampedPage + 1}`)
        .setLabel('Next')
        .setEmoji('▶️')
        .setStyle(ButtonStyle.Secondary)
        .setDisabled(clampedPage >= pageCount - 1)
    );
  }

  rows.push(controls);

  return { embeds: [embed], components: rows };
}

module.exports = { buildListMessage, ITEMS_PER_PAGE };
