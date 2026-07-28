# Grocery List Discord Bot

A shared, per-server grocery list managed entirely through buttons. Any member can add items or remove them — all in one live message.

## 1. Create the bot in the Discord Developer Portal

1. Go to https://discord.com/developers/applications and click **New Application**. Give it a name (e.g. "Grocery List").
2. In the left sidebar, go to **Bot** → click **Reset Token** (or **Add Bot** if prompted) → copy the token. You'll paste this into `.env` as `DISCORD_TOKEN`. Keep it secret — anyone with this token controls your bot.
3. Still on the **Bot** page, no privileged intents are needed for this bot (it only uses slash commands and button/modal interactions).
4. Go to **OAuth2** → **General** and copy the **Client ID** (Application ID) — this goes in `.env` as `CLIENT_ID`.
5. Go to **OAuth2** → **URL Generator**:
   - Scopes: check `bot` and `applications.commands`.
   - Bot Permissions: check `Send Messages`, `Embed Links`, `Use Slash Commands`.
   - Copy the generated URL, open it in your browser, and invite the bot to your server.

## 2. Configure the project

1. Copy `.env.example` to `.env`:
   ```
   DISCORD_TOKEN=your-bot-token-here
   CLIENT_ID=your-application-client-id-here
   ```
2. Install dependencies:
   ```
   npm install
   ```

## 3. Register the slash command and run the bot

```
npm run deploy   # registers /grocery (only needs to be re-run if the command definition changes)
npm start        # logs the bot in and starts listening for interactions
```

You should see `Bot logged in as <name>#0000` in the console.

## 4. Use it

In any channel the bot can see, run `/grocery`. It posts the live grocery list message with:

- **➕ Add Item** — opens a popup to type an item name. Anyone in the server can use this.
- Each item shows as a name button with a **✕** remove button beside it, two items per row.
- **◀️ Prev / ▶️ Next** — appear automatically once the list grows past 8 items (a Discord message only has 5 rows total, and one is reserved for controls).

The list is stored in `data/lists.json`, one entry per server, and survives bot restarts.

## Re-inviting or moving servers

The list is scoped per Discord server (guild ID), so each server the bot is in gets its own independent grocery list automatically — no extra setup needed.
