import { defineModule } from "../../core/sandbox/authoring/defineModule";

export default defineModule({
  id: "core.reveal",
  name: "Reveal",
  version: "1.0.1",
  description: "Open the selected item with the system default app.",
  permissions: [
    "launch"
  ],
  commands: [
    {
      id: "core.reveal.open-with-system",
      label: "Open with System",
      icon: "new-tab",
      contextMenu: true,
      contextMenuCategory: "View",
      when: { selection: "single" },
    },
  ],
  setup(host) {
    host.onCommand("core.reveal.open-with-system", async (snap) => {
      const target = snap.selectedItems[0];
      if (target) await host.fs.openItem(target.path);
    });
  },
});
