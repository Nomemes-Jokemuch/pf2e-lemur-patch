// scripts/animist.js

const MODULE_ID = "nomemes-homebrew";

const APPARITION_UUIDS = [
  "Compendium.nomemes-homebrew.le-classes.Item.csrF8UOWPl1rr6st", // Crafter in the Vault
  "Compendium.nomemes-homebrew.le-classes.Item.EyRHVD4h2eZYIsk5", // Custodian of Groves and Gardens
  "Compendium.nomemes-homebrew.le-classes.Item.UbOFa3BBHO8HwLJR", // Echo of Lost Moments
  "Compendium.nomemes-homebrew.le-classes.Item.NNVkvA9fmyFy68ag", // Lurker in Devouring Dark
  "Compendium.nomemes-homebrew.le-classes.Item.95maDg6AsCTLPAmS", // Monarch of the Fey Courts
  "Compendium.nomemes-homebrew.le-classes.Item.ImJ09rEZW5WtS26L", // Stalker in Darkened Boughs
  "Compendium.nomemes-homebrew.le-classes.Item.M3q0KIyuMvSgUZH7", // Vanguard of Roaring Waters
  "Compendium.nomemes-homebrew.le-classes.Item.k9P2mXRjyy5X24rH"  // Witness to Ancient Battles
];

/**
 * A FormApplication whose only purpose is to be triggered from the settings menu.
 * It never actually renders a window — clicking the settings button performs
 * the registration and returns immediately.
 */
class RegisterApparitionsMenu extends FormApplication {
  static get defaultOptions() {
    return foundry.utils.mergeObject(super.defaultOptions, {
      id: "nomemes-homebrew-register-apparitions",
      title: "Register Animist Apparitions"
    });
  }

  /** Skip rendering entirely — just perform the action. */
  async render() {
    await this._performRegistration();
    return this;
  }

  async _performRegistration() {
    if (!game.dailies?.api?.registerHomebrewEntries) {
      ui.notifications.error(
        "PF2e Dailies module is not active or its API is unavailable."
      );
      return;
    }

    try {
      await game.dailies.api.registerHomebrewEntries({ animist: APPARITION_UUIDS });
      ui.notifications.info(
        `Registered ${APPARITION_UUIDS.length} Animist apparitions with PF2e Dailies.`
      );
    } catch (err) {
      console.error("Failed to register Animist apparitions:", err);
      ui.notifications.error(
        "Failed to register apparitions. See the console (F12) for details."
      );
    }
  }

  // Required by FormApplication, but never used since render() is overridden.
  async getData() { return {}; }
  async _updateObject() {}
}

Hooks.once("init", () => {
  game.settings.registerMenu(MODULE_ID, "registerApparitions", {
    name: "Register Animist Apparitions",
    label: "Register",
    hint: "Registers homebrew Animist apparitions with the PF2e Dailies module.",
    icon: "fas fa-spirit",
    type: RegisterApparitionsMenu,
    restricted: true
  });
});