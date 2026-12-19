Hooks.once("ready", () => {
  if (!game.user.isGM) return;

  function getAchievementFavorBonus(item) {
    const flagged = Number(item.getFlag("world", "aiFavorBonus") ?? 0);
    if (flagged) return flagged;

    const contents = Array.isArray(item.system?.contents) ? item.system.contents : [];
    const favorEntries = contents.filter(c => c?.name === "AI Favor");
    if (favorEntries.length) return favorEntries.length;

    const rewardText = String(item.system?.reward ?? "");
    const match = rewardText.match(/gain\s+(\d+)\s+ai\s+favor/i);
    return match ? Number(match[1]) : 0;
  }

  Hooks.on("createItem", (item, options, userId) => {
    if (game.user.id !== userId) return;
    const actor = item.parent;
    if (!actor || actor.type !== "pc") return;
    if (item.type !== "achievement") return;

    void (async () => {
      try {
        const bonus = getAchievementFavorBonus(item);
        if (!bonus) return;

        const prev = Number(actor.system?.aiFavor ?? 0);
        const next = prev + bonus;
        await actor.update({ "system.aiFavor": next });
        await ChatMessage.create({
          speaker: ChatMessage.getSpeaker({ actor }),
          content: `<p><strong>${item.name}:</strong> ${actor.name} gains <strong>+${bonus} AI Favor</strong> (${prev} &rarr; ${next}).</p>`
        });
      } catch (err) {
        console.error("DCC AI Favor hook failed:", err);
      }
    })();
  });
});