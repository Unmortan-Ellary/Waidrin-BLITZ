// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2025  Philipp Emanuel Weidmann <pew@worldwidemann.com>

import { Box, Text } from "@radix-ui/themes";
import WizardStep from "@/components/WizardStep";

export default function Welcome({ onNext, onBack }: { onNext?: () => void; onBack?: () => void }) {
  return (
    <WizardStep title="Welcome" onNext={onNext} onBack={onBack}>
      <Box mb="5">
        <Text size="6" weight="bold" align="center" as="p">
          Waidrin BLITZ designed around CORE principles:
        </Text>
      </Box>
      <Box mb="5">
        <Text size="5">
          <Text weight="bold" color="amber">
            Modernization:
          </Text>{" "}
          Fully supports models like Gemma 4, GLM 5.2 or newer, supports long thinking without problems. Extended limits
          and reworked prompts. Compatible with any modern <Text color="orange">llama.cpp</Text> based endpoints that
          supports <Text color="orange">OpenAI API</Text>. Reworked visuals for more complete and polished look.
        </Text>
      </Box>
      <Box mb="5">
        <Text size="5">
          <Text weight="bold" color="amber">
            Grounded:
          </Text>{" "}
          Not a NEXT big thing. Aimed at quick, rough and randomly chaotic RP sessions with{" "}
          <Text color="orange">Easy Start - Easy Death - Easy Start</Text> motto. Clean interface and curated features
          without clutter. Without TTS or Image Generation - this is a BOOK like <Text color="orange">BYOI</Text> experience (Bring Your OWN
          Imagination).
        </Text>
      </Box>
      <Box mb="5">
        <Text size="5">
          <Text weight="bold" color="amber">
            Portable:
          </Text>{" "}
          Whole RP system compiled into a single easy to run <Text color="orange">*.html</Text> file that embeds all
          graphics, fonts, engine and other assets to be around 3-5mb total. Dependency free, portable (supports JSON
          export / import), easy to use experience, just a TAB in your browser.
        </Text>
      </Box>

      <Box mb="5" mt="6">
        <Text size="6" weight="bold" align="center" as="p">
          Waidrin BLITZ Systems:
        </Text>
      </Box>
      <Box mb="5">
        <Text size="5">
          <Text weight="bold" color="mint">
            TURN System:
          </Text>{" "}
          Allows extended control over Chat History packed as TURNs. Each TURN consists of{" "}
          <Text color="orange">USER Message, LLM Message (Versions), CHAR Introductions, Actions</Text>. Each{" "}
          <Text color="orange">Version</Text> stores unique regenerated{" "}
          <Text color="orange">LLM Message, CHAR Introductions, Actions</Text>. By{" "}
          <Text color="orange">Deleting</Text> last (1/1) <Text color="orange">Version</Text> you will return to
          previous TURN. Not stellar, but easy to understand, hard to break solution.
        </Text>
      </Box>
      <Box mb="5">
        <Text size="5">
          <Text weight="bold" color="mint">
            STATE System:
          </Text>{" "}
          Save / Load your sessions as <Text color="orange">JSON</Text> files. Design your OWN adventures and SHARE it with friends, same as you
          share CHARA cards.
        </Text>
      </Box>

      <Box mb="5" mt="6">
        <Text size="6" weight="bold" align="center" as="p">
          Tips and Tricks:
        </Text>
      </Box>
      <Box mb="5">
        <Text size="5">
          <Text weight="bold" color="violet">
            Be Creative:
          </Text>{" "}
          LLMs are good at extending already given unique concepts, but they are <Text color="orange">NOT</Text> good at creating unique concepts on
          their own, for LLMs the most generic and overused ideas are the <Text color="orange">best</Text> ones to use,
          since they are mathematically correct options. This is why <Text color="orange">YOU</Text> need to be creative and provide interesting
          ideas for your LLM and then explore those ideas together.
        </Text>
      </Box>
      <Box mb="5">
        <Text size="5">
          <Text weight="bold" color="violet">
            World Info:
          </Text>{" "}
          Focus on most unique and interesting facts about your world, there is no point describing most generic aspects
          - LLM will fill those gaps. Treat <Text color="orange">World Info</Text> as System Prompt for your world: add
          most crucial instructions, rules, lore, factions.
        </Text>
      </Box>
      <Box mb="5">
        <Text size="5">
          <Text weight="bold" color="violet">
            Character Info:
          </Text>{" "}
          If you want an interesting story - be an interesting character! If your character just an{" "}
          <Text color="orange">Adventurer</Text> without purpose or goals, you&apos;ll end up wandering around
          aimlessly, LLM needs a good hints what to do with your character and how to progress the story. Be more
          specific about who you are and what you&apos;re after - <Text color="orange">you are Dragon Slayer and want to track down a Dragon?
          Ask people about it! You are a Demon Hunter and now your hand is possessed by a Succubus Queen and Inquisition
          is hot on your heels?</Text> Oh there will be a LOT of interaction!
        </Text>
      </Box>
      <Box mb="5">
        <Text size="5">
          <Text weight="bold" color="violet">
            Master State Debugger:
          </Text>{" "}
          <Text color="orange">State Debugger</Text> is a powerful tool that allows full control of your settings and
          active session, almost any problem can be solved using this tool. Change or add any{" "}
          <Text color="orange">Sampler</Text>, tweak API, copy or paste <Text color="orange">CHARs</Text>, edit any location, message or variable.
        </Text>
      </Box>

      <Box mt="6">
        <Text size="4" color="gray" align="center" as="p">
          In Good Memory of Philipp Emanuel Weidmann (P-E-W)
          <br />
          Your Ideas will not be Forgotten.
        </Text>
      </Box>
    </WizardStep>
  );
}
