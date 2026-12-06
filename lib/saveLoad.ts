// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2027 Unmortan Ellary

import * as z from "zod/v4";
import * as schemas from "./schemas";
import { getState, type PluginWrapper, persistedState, type State, useStateStore } from "./state";

// Save file layout: { version, savedAt, state }, where state is the exact
// browser state (same data the store persists to localStorage). Loading
// also accepts a raw state object without the wrapper.

const FileExtras = z.object({
  // Plugin wrappers are persisted without their live instances; the
  // instances are re-attached from the currently loaded plugins.
  plugins: z
    .array(z.object({ name: z.string(), enabled: z.boolean(), settings: z.record(z.string(), z.unknown()) }))
    .optional(),
  activeBackend: z.string().optional(),
});

// Build the save file name from the world name and the current date,
// e.g. "Argos-2026-11-06.json". Characters that are hostile to file
// names are stripped, and placeholder/empty world names fall back to "World".
function saveFileName(state: State): string {
  const name = state.world.name.replaceAll(/[\\/:*?"<>|]/g, "").trim();
  const now = new Date();
  const date = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  return `${name === "" || name === "[name]" ? "World" : name}-${date}.json`;
}

// Write the current state to a JSON file the browser downloads,
// named after the world and the current date (WORLDNAME-DATE.json).
export function saveState(): void {
  const state = getState();
  const file = {
    version: 1,
    savedAt: new Date().toISOString(),
    state: persistedState(state),
  };

  const url = URL.createObjectURL(new Blob([JSON.stringify(file, null, 2)], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = saveFileName(state);
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

// Read a save file, validate it, and apply it to the store. Game state is
// replaced wholesale; live-only store fields (backends, set, setAsync) are
// kept, and loaded plugin instances are re-attached to the file's plugin
// wrappers by name. Running through setAsync serializes this with engine
// operations, so a load can never interleave with an LLM turn.
export async function loadStateFile(file: File): Promise<void> {
  let parsed: unknown;
  try {
    parsed = JSON.parse(await file.text());
  } catch {
    throw new Error("Save file is not valid JSON");
  }

  // Accept both the wrapped format written by saveState() and a raw state object.
  const candidate = (parsed as { state?: unknown }).state ?? parsed;

  let state: State;
  let extras: z.infer<typeof FileExtras>;
  try {
    state = schemas.State.parse(candidate);
    extras = FileExtras.parse(candidate);
  } catch (error) {
    throw new Error(
      `Save file does not contain a valid state: ${error instanceof Error ? error.message : String(error)}`,
    );
  }

  const livePlugins = getState().plugins.filter((plugin) => plugin.plugin);

  await useStateStore.getState().setAsync(async (draft) => {
    Object.assign(draft, state);

    if (extras.activeBackend !== undefined) {
      draft.activeBackend = extras.activeBackend;
    }
    if (extras.plugins !== undefined) {
      // Re-attach currently loaded instances; plugins from the file that
      // are not loaded right now keep no instance and stay dormant until
      // the app is reloaded and picks them up again by manifest name.
      draft.plugins = extras.plugins.map((plugin) => {
        const live = livePlugins.find((l) => l.name === plugin.name);
        return { ...plugin, plugin: live?.plugin } as PluginWrapper;
      });
    }
  });
}
