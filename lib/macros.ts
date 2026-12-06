// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2027 Unmortan Ellary

// Macro Engine for final LLM prompts.
//
// A macro is written as {{command arg|arg|...}}. Before a prompt is sent to
// the LLM server, all macros in it are expanded in place. Innermost macros
// are expanded first, so macros may contain other macros. Empty macros
// ({{}}), macros with an unknown command, and macros whose handler produces
// nothing are removed from the text entirely.

export type MacroHandler = (args: string[]) => string;

const macroRegistry: Record<string, MacroHandler> = {
  // {{pick coffee|tie|cola}} -> one of the cases, chosen at random.
  pick: (choices) => {
    const valid = choices.filter((choice) => choice !== "");
    return valid.length > 0 ? valid[Math.floor(Math.random() * valid.length)] : "";
  },
};

// Registers an additional macro command; used by future extensions.
export function registerMacro(command: string, handler: MacroHandler): void {
  macroRegistry[command] = handler;
}

// Matches one innermost macro, i.e. a {{...}} pair without nested braces.
const INNERMOST_MACRO = /\{\{([^{}]*)\}\}/g;

// Expands all macros in the text and returns the result.
export function processMacros(text: string): string {
  for (let round = 0; round < 10000; round++) {
    const expanded = text.replace(INNERMOST_MACRO, (_, body: string) => {
      const trimmed = body.trim();
      const separator = trimmed.indexOf(" ");
      const command = separator === -1 ? trimmed : trimmed.slice(0, separator);
      const handler = macroRegistry[command];
      if (!handler) {
        // Empty ({{}}) or unknown command: remove the macro.
        return "";
      }
      const args =
        separator === -1
          ? []
          : trimmed
              .slice(separator + 1)
              .split("|")
              .map((arg) => arg.trim());
      return handler(args);
    });

    if (expanded === text) {
      // No macros left, or the output is stable.
      return text;
    }
    text = expanded;
  }

  // A handler whose output keeps containing macros (pathological case);
  // remove everything that still looks like a macro.
  return text.replaceAll(INNERMOST_MACRO, "");
}
