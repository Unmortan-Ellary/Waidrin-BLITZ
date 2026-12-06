// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2025  Philipp Emanuel Weidmann <pew@worldwidemann.com>

import { DropdownMenu, IconButton, Text } from "@radix-ui/themes";
import { useRef, useState } from "react";
import { GiElfHelmet } from "react-icons/gi";
import ErrorPopup from "@/components/ErrorPopup";
import { reset } from "@/lib/engine";
import { loadStateFile, saveState } from "@/lib/saveLoad";

export default function MainMenu() {
  const fileInput = useRef<HTMLInputElement>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [onErrorRetry, setOnErrorRetry] = useState<(() => void) | undefined>(undefined);
  const [onErrorCancel, setOnErrorCancel] = useState<(() => void) | undefined>(undefined);

  const loadFile = async (file: File) => {
    try {
      await loadStateFile(file);
    } catch (error) {
      let message = error instanceof Error ? error.message : String(error);
      if (!message) {
        message = "Unknown error";
      }
      setErrorMessage(message);
      // Failures are deterministic per file, so retrying re-opens the
      // file picker and lets the user select another save file.
      setOnErrorRetry(() => () => {
        setErrorMessage("");
        fileInput.current?.click();
      });
      setOnErrorCancel(() => () => setErrorMessage(""));
    }
  };

  return (
    <>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger>
          <IconButton className="fixed top-3 left-3" variant="ghost" color="gray">
            <GiElfHelmet size="35" />
          </IconButton>
        </DropdownMenu.Trigger>

        <DropdownMenu.Content color="gray">
          <DropdownMenu.Item onClick={saveState}>
            <Text size="5">Save state</Text>
          </DropdownMenu.Item>
          <DropdownMenu.Item onClick={() => fileInput.current?.click()}>
            <Text size="5">Load state</Text>
          </DropdownMenu.Item>
          <DropdownMenu.Item color="red" onClick={reset}>
            <Text size="5">Reset state (wipes all progress)</Text>
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Root>

      <input
        ref={fileInput}
        type="file"
        accept=".json,application/json"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          event.target.value = "";
          if (file) {
            loadFile(file);
          }
        }}
      />

      {errorMessage && <ErrorPopup errorMessage={errorMessage} onRetry={onErrorRetry} onCancel={onErrorCancel} />}
    </>
  );
}
