import { MessageFlags, SlashCommandBuilder } from "discord.js";
import { sendDailyQuestion } from "../../utils/sendDailyQuestion.js";
import permissionCheck from "../../utils/permissionCheck.js";

export default {
  data: new SlashCommandBuilder()
    .setName("dqsend")
    .setDescription("Force send the daily question prompt to the channel.")
    .addStringOption((option) =>
      option
        .setName("id")
        .setDescription("id of question to send (optional)")
        .setRequired(false)
    ),
  async execute(interaction) {
    if (!(await permissionCheck(interaction))) {
      return;
    }
    
    await interaction.reply({
      content: "Daily question prompt sent.",
      flags: MessageFlags.Ephemeral,
    });
    const displayName =
      interaction.member?.displayName || interaction.user.username;

    const channelId = process.env.DQ_SEND_CHANNEL_ID;
    const channel = await interaction.client.channels.fetch(channelId);
    await sendDailyQuestion(channel, interaction.options.getString("id"));
  },
};
