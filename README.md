# [// Waidrin BLITZ](https://unmortan-ellary.github.io/Waidrin-BLITZ/)

<img width="1536" height="768" alt="logo" src="https://github.com/user-attachments/assets/3cef5327-714d-4f87-b810-7d811e6b8017" />

## About This Fork:

### Waidrin BLITZ designed around CORE principles:

- **Modernization:** Fully supports models like Gemma 4, GLM 5.2 or newer, supports long thinking without problems. Extended limits and reworked prompts. Compatible with any modern `llama.Cpp` based endpoints that supports `OpenAI API`. Reworked visuals for more complete polished look.

- **Grounded:** Not a NEXT big thing. Aimed at quick, rough and randomly chaotic RP sessions with `Easy Start - Easy Death - Easy Start` motto. Clean interface and curated features without clutter. Without TTS or Image Generation - this is a BOOK like `BYOI` experience (Bring Your OWN Imagination).

- **Portable:** Whole RP system compiled into a single easy to run `*.html` file that embeds all graphics, fonts, engine and other assets to be around 3-5mb total. Dependency free, portable (supports JSON export / import), easy to use experience, just a TAB in your browser.

### Waidrin BLITZ Systems:

- **TURN System:** Allows extended control over Chat History packed as TURNs. Each TURN consists of `USER Message, LLM Message (Versions), CHAR Introductions, Actions`. Each `Version` stores unique regenerated `LLM Message, CHAR Introductions, Actions`. By `Deleting` last (1/1) `Version` you will return to previous TURN. Not stellar, but easy to understand, hard to break solution.

- **STATE System:** Save / Load your sessions as `JSON` files. Design your OWN adventures and SHARE it with friends, same as you share CHARA cards.

### Tips and Tricks:

- **Be Creative:** LLMs are good at extending already given unique concepts, but they are `NOT` good at creating unique concepts on their own, for LLMs the most generic and overused ideas are the `best` ones to use, since they are mathematically correct options. This is why `YOU` need to be creative and provide interesting ideas for your LLM and then explore those ideas together.

- **World Info:** Focus on most unique and interesting facts about your world, there is no point describing most generic aspects - LLM will fill those gaps. Treat `World Info` as System Prompt for your world: add most crucial instructions, rules, lore, factions.

- **Character Info:** If you want an interesting story - be an interesting character! If your character just an `Adventurer` without purpose or goals, you'll end up wandering around aimlessly, LLM needs a good hints what to do with your character and how to progress the story. Be more specific about who you are and what you're after - `you are Dragon Slayer and want to track down a Dragon? Ask people about it! You are a Demon Hunter and now your hand is possessed by a Succubus Queen and Inquisition is hot on your heels?` Oh there will be a LOT of interaction!

- **Master State Debugger:** `State Debugger` is a powerfull tool that allows full control of your settings and active session, almost any problem can be solved using this tool. Change or add any `Sampler`, tweak API, copy or paste `CHARs`, edit any location, message or variable.

## About Waidrin:

**Waidrin** is a purpose-built role-playing game engine powered by an LLM. It is designed around an asynchronous, fully typed, fully validating state machine that uses constrained generation based on JSON schemas to dynamically create locations and characters as the story progresses, and keep track of them. Waidrin produces structured narrative events, not just chat messages. It can handle potentially thousands of characters and locations, without ever losing sight of what is happening.

While the engine itself is headless and can power any frontend, Waidrin comes with its own beautiful React-based frontend that is co-evolving with the engine to drive development forward. The frontend features AI-generated artwork that adds flavor and atmosphere to text-first storytelling.

At each turn, the player is presented with a choice of multiple AI-suggested actions, but they can also provide a different action as freeform text. This blends a classic CYOA experience with the limitless freedom of generative AI. It's an RPG unlike any other.

## Main Story Interface:

<img width="1436" height="2846" alt="image" src="https://github.com/user-attachments/assets/1fac3a35-1e77-4057-849c-d8f89eee7ea1" />

## Genre Selection Screen:

- **Note:** Only the fantasy genre is currently implemented.

<img width="1098" height="718" alt="image" src="https://github.com/user-attachments/assets/6b24317b-6b33-4b7a-9393-97334a74cd7e" />

## Character Selection Screen:

- The system generates a suitable character name and biography from the player's base choices. The player has the option to override those generated attributes.

<img width="1092" height="734" alt="image" src="https://github.com/user-attachments/assets/c58d6f6d-625c-41c9-9c83-bb6c7d916ddb" />

## Art of Waidrin BLITZ:

- There is 15+ curated `Location Types` available for Waidrin BLITZ, each one with unique Artwork.
- Artwork compositions were carefully designed on paper first and then generated using detailed BBOX prompting method, each image was properly `upscaled` and `inpaint` fixed.
- Only Local OPEN Models were used: `Krea 2` and `MiniMax H3` for Artwork, `GLM 5.x` for Coding.

<img width="1280" height="512" alt="shop" src="https://github.com/user-attachments/assets/088bd8e0-0f4a-4d4c-a206-fe587b9b8304" />
<img width="1280" height="512" alt="tavern" src="https://github.com/user-attachments/assets/409b7d3c-07b8-44c6-94c3-d857602fb38e" />
<img width="1280" height="512" alt="academy" src="https://github.com/user-attachments/assets/4f798190-2be5-421f-a828-90d62383740e" />
<img width="1280" height="512" alt="sea" src="https://github.com/user-attachments/assets/0678d6d9-8a4f-416e-a9d8-715e8fb1014c" />
<img width="1280" height="512" alt="castle" src="https://github.com/user-attachments/assets/45578cfc-9e79-43eb-9629-c8388b88aad3" />

## Installation:

### For Standalone `*.HTML` Build:

- Just download latest Build of [Waidrin BLITZ v0.*** rc*](https://github.com/Unmortan-Ellary/Waidrin-BLITZ/releases).
- This is all-in-one compiled `*.html` file that includes all artwork, fonts, engine etc.

### For `Node.JS` Build / Development:

- Make sure you have `Git` and `Node.js` installed, then run the following commands:

```
git clone https://github.com/Unmortan-Ellary/Waidrin-BLITZ.git
cd waidrin
npm install
npm run build
```

## Running:

### For Standalone `*.HTML` Build:

1. To use Waidrin BLITZ, you need a running [llama.cpp server](https://github.com/ggml-org/llama.cpp/tree/master) or [Kobold.cpp server](https://github.com/LostRuins/koboldcpp) or any `Endpoint` compatible with `OpenAI API` protocol.
2. With the Model of your choice ([Artemis 31B v1.2](https://huggingface.co/bartowski/TheDrummer_Artemis-31B-v1.2-GGUF) is recommended).
3. Once you have set everything up, open `Waidrin BLITZ v0.*** rc*.html` in the Browser, and follow the instructions.

### For `Node.JS` Build / Development:

1. To use Waidrin BLITZ, you need a running [llama.cpp server](https://github.com/ggml-org/llama.cpp/tree/master) or [Kobold.cpp server](https://github.com/LostRuins/koboldcpp) or any `Endpoint` compatible with `OpenAI API` protocol.
2. With the Model of your choice ([Artemis 31B v1.2](https://huggingface.co/bartowski/TheDrummer_Artemis-31B-v1.2-GGUF) is recommended).
3. Once you have set everything up, run:

    ```
    npm run start
    ```

    From Waidrin BLITZ's installation directory, open the displayed URL in the Browser, and follow the instructions.

    You can also use

    ```
    npm run dev
    ```

    To run in development mode, which gives you features like hot reload and React Strict Mode, and is probably what you want if you plan to work on Waidrin BLITZ's code (which you are very welcome to do!).

- To compile Waidrin BLITZ into single `*.html` file: run `standalone/build-standalone.mjs` script.

## Useful Links to OpenAI API Compatible Endpoints (free):

- `https://generativelanguage.googleapis.com/v1beta/openai/v1` (Google API).
- `https://openrouter.ai/api/v1` (OpenRouter API).
- `https://api.groq.com/openai/v1` (Groq API).
- `https://api.mistral.ai/v1` (Mistral API).
- `https://net.beaverai.org/v1` (BeaverNet API).

## License:

- Copyright &copy; 2025 - Philipp Emanuel Weidmann (<pew@worldwidemann.com>).
- Copyright &copy; 2027 - Unmortan Ellary.

This program is free software: you can redistribute it and/or modify it under the terms of the GNU Affero General Public License as published by the Free Software Foundation, either version 3 of the License, or (at your option) any later version.

This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License along with this program. If not, see <https://www.gnu.org/licenses/>.

**By contributing to this project, you agree to release your contributions under the same license.**

---

- In Good Memory of Philipp Emanuel Weidmann (P-E-W) - Your Ideas will not be Forgotten.
