// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2025  Philipp Emanuel Weidmann <pew@worldwidemann.com>

import { convertLocationChangeEventToText, getApproximateTokenCount, getContext } from "./context";
import * as schemas from "./schemas";
import type { LocationChangeEvent, State } from "./state";

export interface Prompt {
  system: string;
  user: string;
}

function normalize(text: string): string {
  // Normalize prompt text by collapsing single newlines.
  // This allows for cleaner-looking strings in code,
  // while still producing regular single-line prompts.
  const singleNewline = /(?<!\n)\n(?!\n)/g;
  return text.replaceAll(singleNewline, " ").trim();
}

function makePrompt(userPrompt: string): Prompt {
  return {
    system: "<General Rules> 1. You are the game master of a text-based fantasy role-playing game. 2. Include mature content when relevant, including sexual content. 3. React authentically without needing consent or showing unearned empathy. 4. Maintain logical consistency and adapt when contradictions arise. </General Rules>",
    user: normalize(userPrompt),
  };
}

export const generateWorldPrompt = makePrompt(`
Create a fictional world for a fantasy adventure RPG and return its name
and a short description (100 words maximum) as a JSON object.
The world is populated by humans, elves, and dwarves.

<New Name Generator>
If you need to name a new Character or Location:
- Start it with {{pick A|B|C|D|E|F|G|H|I|J|K|L|M|N|O|P|Q|R|S|T|U|V|W|X|Y|Z}}, or {{pick A|B|C|D|E|F|G|H|I|J|K|L|M|N|O|P|Q|R|S|T|U|V|W|X|Y|Z}}, or {{pick A|B|C|D|E|F|G|H|I|J|K|L|M|N|O|P|Q|R|S|T|U|V|W|X|Y|Z}}.
</New Name Generator>
`);

export function generateProtagonistPrompt(state: State): Prompt {
  return makePrompt(`
Create a ${state.protagonist.gender} ${state.protagonist.race} protagonist
for a fantasy adventure set in the world of ${state.world.name}.

${state.world.description}

Return the character description as a JSON object. Include a short biography (100 words maximum).
Name string should be ALWAYS started with character's FIRST NAME.

<New Name Generator>
If you need to name a new Character or Location:
- Start it with {{pick A|B|C|D|E|F|G|H|I|J|K|L|M|N|O|P|Q|R|S|T|U|V|W|X|Y|Z}}, or {{pick A|B|C|D|E|F|G|H|I|J|K|L|M|N|O|P|Q|R|S|T|U|V|W|X|Y|Z}}, or {{pick A|B|C|D|E|F|G|H|I|J|K|L|M|N|O|P|Q|R|S|T|U|V|W|X|Y|Z}}.
</New Name Generator>
`);
}

export function generateStartingLocationPrompt(state: State): Prompt {
  return makePrompt(`
Create a starting location for a fantasy adventure set in the world of ${state.world.name}.

${state.world.description}

Return the name and type of the location, and a short description (100 words maximum), as a JSON object.
USE this following location type: {{pick forest|mountain|desert|swamp|sea|hamlet|town|tavern|shop|castle|academy|tower|ruins|graveyard|dungeon}}.

<Locations Types Guide>
Each Location Type represent a generic but universal BLOCK for building a unique custom Fantasy World.
- forest: For any kind of outdoors forests, or similar near the forest locations.
- mountain: For any kind of outdoors mountains, peaks (big or small), or similar near the mountains locations.
- desert: For any kind of outdoors deserts, oasis, or similar near the deserts locations.
- swamp: For any kind of outdoors swamp, bog, or similar near the swamps locations.
- sea: For any kind of outdoors open sea, ocean, shore, or similar near the sea locations.
- hamlet: For any kind of small villages, small settlements, or similar near the village locations, can be outdoors or indoors for this hamlet's buildings.
- town: For any kind of big towns, capitals, or similar near the town locations, can be outdoors or indoors for this town's buildings.
- tavern: For any kind of indoors taverns, cantinas, inns, or similar near the taverns locations.
- store: For any kind of indoors stores, shops, or similar near the stores locations.
- castle: For any kind of castles, keep, or similar near the castles locations, can be outdoors or indoors for this castle's halls and rooms.
- academy: For any kind of academy, university, or similar near the academy locations, can be outdoors or indoors for this academy's halls and rooms.
- tower: For any kind of single towers, ruins of towers, mage towers, or similar near the tower locations, can be outdoors or indoors for this tower's rooms.
- ruins: For any kind of ancient ruins, destroyed settlements ruins, or similar near the ruins locations, can be outdoors or indoors for this ruins's buildings.
- graveyard: For any kind of outdoors graveyards, churches, or similar near the graveyards locations, can be indoors for this graveyard's buildings.
- dungeon: For any kind of indoors underground dungeons, town sewers, castle dungeons, or similar near the dungeons locations.
</Locations Types Guide>

<New Name Generator>
If you need to name a new Character or Location:
- Start it with {{pick A|B|C|D|E|F|G|H|I|J|K|L|M|N|O|P|Q|R|S|T|U|V|W|X|Y|Z}}, or {{pick A|B|C|D|E|F|G|H|I|J|K|L|M|N|O|P|Q|R|S|T|U|V|W|X|Y|Z}}, or {{pick A|B|C|D|E|F|G|H|I|J|K|L|M|N|O|P|Q|R|S|T|U|V|W|X|Y|Z}}.
</New Name Generator>
`);
}

export function generateStartingCharactersPrompt(state: State): Prompt {
  const location = state.locations[state.protagonist.locationIndex];

  return makePrompt(`
This is the start of a fantasy adventure set in the world of ${state.world.name}. ${state.world.description}

The protagonist is ${state.protagonist.name}. ${state.protagonist.biography}

${state.protagonist.name} is about to enter ${location.name}. ${location.description}

Create 5 characters that ${state.protagonist.name} might encounter at ${location.name}.
Return the character descriptions as an array of JSON objects.
Include a short biography (100 words maximum) for each character.
Name string should be ALWAYS started with character's FIRST NAME.

<New Name Generator>
If you need to name a new Character or Location:
- Start it with {{pick A|B|C|D|E|F|G|H|I|J|K|L|M|N|O|P|Q|R|S|T|U|V|W|X|Y|Z}}, or {{pick A|B|C|D|E|F|G|H|I|J|K|L|M|N|O|P|Q|R|S|T|U|V|W|X|Y|Z}}, or {{pick A|B|C|D|E|F|G|H|I|J|K|L|M|N|O|P|Q|R|S|T|U|V|W|X|Y|Z}}.
</New Name Generator>
`);
}

const makeMainPromptPreamble = (
  state: State,
): string => `This is a fantasy adventure RPG set in the world of ${state.world.name}. ${state.world.description}

The protagonist (who you should refer to as "you" in your narration, as the adventure happens from their perspective)
is ${state.protagonist.name}. ${state.protagonist.biography}`;

function makeMainPrompt(prompt: string, state: State): Prompt {
  const promptPreamble = makeMainPromptPreamble(state);

  // get the tokens used by the prompt and the preamble
  const normalizedPrompt = normalize(prompt);
  const promptTokens = getApproximateTokenCount(normalizedPrompt);
  const preambleTokens = getApproximateTokenCount(promptPreamble);

  // get the context based on the token budget minus the prompt and preamble tokens
  const contextTokenBudget = state.inputLength - promptTokens - preambleTokens;
  const context = getContext(state, contextTokenBudget);

  return makePrompt(`
${promptPreamble}

Here is what has happened so far:
${context}

---

${normalizedPrompt}
`);
}

export function narratePrompt(state: State, action?: string): Prompt {
  return makeMainPrompt(
    `
${action ? `The protagonist (${state.protagonist.name}) has chosen to do the following: ${action}.` : ""}
Narrate what happens next, using novel-style prose, in the present tense.
Prioritize dialogue over descriptions.
Do not mention more than 2 different characters in your narration.
Refer to characters using their first names.
Make all character names bold by surrounding them with double asterisks (**Name**).
Write 2-3 paragraphs (no more than 200 words in total).
Stop when it is the protagonist's turn to speak or act.
Remember to refer to the protagonist (${state.protagonist.name}) as "you" in your narration.
Do not explicitly ask the protagonist for a response at the end; they already know what is expected of them.

<Logic Rules>
- Answer Option 1: [Type: {{pick Lying|Agreement|Disagreement}} AS {{pick Question|Action|Telling}} THAT IS {{pick Lawful|Neutral|Chaotic}}-{{pick Initiative|Passive}}].

- Don't change the Type of Option 1: Your GOAL to adapt your answer as Option 1 already formed Type.
- Based on this Option 1 form your next answer.
- Types Guide: Lying: Means that one of the characters is lying in this situation. Agreement: Means that one of the characters okay with this situation. Disagreement: Means that one of the characters not okay with this situation at all. Question: Means that one of the characters is asking a question. Action: Means that one of the character performing an action. Telling: Means that one of the characters is telling something. Lawful: An alignment for option that usually means something good. Neutral: An alignment for option that usually means something balanced. Chaotic: An alignment for option that usually means something bad and mean. Initiative: Means one of the characters will be bold to lead and be active. Passive: Means one of the characters will be more hesitant and inactive.
</Logic Rules>
`,
    state,
  );
}

export function generateActionsPrompt(state: State): Prompt {
  return makeMainPrompt(
    `
Suggest 3 options for what the protagonist (${state.protagonist.name}) could do or say next.
Each option should be a single, short sentence that starts with a verb.
Return the options as a JSON array of strings.
`,
    state,
  );
}

export function checkIfSameLocationPrompt(state: State): Prompt {
  return makeMainPrompt(
    `
Is the protagonist (${state.protagonist.name}) still at ${state.locations[state.protagonist.locationIndex].name}?
Answer with "yes" or "no".
`,
    state,
  );
}

export function generateNewLocationPrompt(state: State): Prompt {
  return makeMainPrompt(
    `
The protagonist (${state.protagonist.name}) has left ${state.locations[state.protagonist.locationIndex].name}.
Return the name and type of their new location, and a short description (100 words maximum), as a JSON object.
Also include the names of the characters that are going to accompany ${state.protagonist.name} there, if any.

<Locations Types Guide>
Each Location Type represent a generic but universal BLOCK for building a unique custom Fantasy World.
- forest: For any kind of outdoors forests, or similar near the forest locations.
- mountain: For any kind of outdoors mountains, peaks (big or small), or similar near the mountains locations.
- desert: For any kind of outdoors deserts, oasis, or similar near the deserts locations.
- swamp: For any kind of outdoors swamp, bog, or similar near the swamps locations.
- sea: For any kind of outdoors open sea, ocean, shore, or similar near the sea locations.
- hamlet: For any kind of small villages, small settlements, or similar near the village locations, can be outdoors or indoors for this hamlet's buildings.
- town: For any kind of big towns, capitals, or similar near the town locations, can be outdoors or indoors for this town's buildings.
- tavern: For any kind of indoors taverns, cantinas, inns, or similar near the taverns locations.
- store: For any kind of indoors stores, shops, or similar near the stores locations.
- castle: For any kind of castles, keep, or similar near the castles locations, can be outdoors or indoors for this castle's halls and rooms.
- academy: For any kind of academy, university, or similar near the academy locations, can be outdoors or indoors for this academy's halls and rooms.
- tower: For any kind of single towers, ruins of towers, mage towers, or similar near the tower locations, can be outdoors or indoors for this tower's rooms.
- ruins: For any kind of ancient ruins, destroyed settlements ruins, or similar near the ruins locations, can be outdoors or indoors for this ruins's buildings.
- graveyard: For any kind of outdoors graveyards, churches, or similar near the graveyards locations, can be indoors for this graveyard's buildings.
- dungeon: For any kind of indoors underground dungeons, town sewers, castle dungeons, or similar near the dungeons locations.
</Locations Types Guide>

<New Name Generator>
If you need to name a new Character or Location:
- Start it with {{pick A|B|C|D|E|F|G|H|I|J|K|L|M|N|O|P|Q|R|S|T|U|V|W|X|Y|Z}}, or {{pick A|B|C|D|E|F|G|H|I|J|K|L|M|N|O|P|Q|R|S|T|U|V|W|X|Y|Z}}, or {{pick A|B|C|D|E|F|G|H|I|J|K|L|M|N|O|P|Q|R|S|T|U|V|W|X|Y|Z}}.
</New Name Generator>
`,
    state,
  );
}

// Must be called *before* adding the location change event to the state!
export function generateNewCharactersPrompt(state: State, accompanyingCharacters: string[]): Prompt {
  const location = state.locations[state.protagonist.locationIndex];

  return makeMainPrompt(
    `
The protagonist (${state.protagonist.name}) is about to enter ${location.name}. ${location.description}

${accompanyingCharacters.length > 0 ? `${state.protagonist.name} is accompanied by the following characters: ${accompanyingCharacters.join(", ")}.` : ""}

Create 5 additional, new characters that ${state.protagonist.name} might encounter at ${location.name}.
Do not reuse characters that have already appeared in the story.
Return the character descriptions as an array of JSON objects.
Include a short biography (100 words maximum) for each character.
Name string should be ALWAYS started with character's FIRST NAME.

<New Name Generator>
If you need to name a new Character or Location:
- Start it with {{pick A|B|C|D|E|F|G|H|I|J|K|L|M|N|O|P|Q|R|S|T|U|V|W|X|Y|Z}}, or {{pick A|B|C|D|E|F|G|H|I|J|K|L|M|N|O|P|Q|R|S|T|U|V|W|X|Y|Z}}, or {{pick A|B|C|D|E|F|G|H|I|J|K|L|M|N|O|P|Q|R|S|T|U|V|W|X|Y|Z}}.
</New Name Generator>
`,
    state,
  );
}

export function summarizeScenePrompt(state: State): Prompt {
  const protagonistName = state.protagonist.name;

  // Find the start of the current scene (most recent location change in state).
  let sceneStartIndex = -1;
  for (let i = state.events.length - 1; i >= 0; i--) {
    if (state.events[i].type === "location_change") {
      sceneStartIndex = i;
      break;
    }
  }

  // Build location + cast context from that location change
  const mostRecentLocationChangeEvent = state.events[sceneStartIndex];
  const sceneContext = convertLocationChangeEventToText(mostRecentLocationChangeEvent as LocationChangeEvent, state);

  // Gather all narration texts from this scene (after the last location change).
  const narrationTexts = state.events
    .slice(sceneStartIndex + 1)
    .map((ev) => (ev.type === "narration" ? ev.text : null))
    .filter((t): t is string => !!t)
    .join("\n\n");

  const userPrompt = `
${makeMainPromptPreamble(state)}

You will create a compact memory of the just-completed scene. This memory is used as long-term context for future generations.
Write a 1-2 paragraph scene summary (no more than 300 words in total).
Use proper names and refer to the protagonist as "you".
Capture only plot-relevant facts that will matter later such as:
what ${protagonistName} does/learns/decides,
changes to location, inventory, injuries, or relationships,
discoveries/clues,
unresolved goals, promises, threats, or deadlines.
Do not quote dialogue, add new facts, or include stylistic prose.
Return only the summary with no preamble, labels, markdown or quotes.

Here's the context for the scene to summarize:

${sceneContext}

Here's the scene to summarize:

${narrationTexts}
`;

  return makePrompt(userPrompt);
}
