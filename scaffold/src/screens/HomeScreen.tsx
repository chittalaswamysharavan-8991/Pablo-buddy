import { useState } from 'react';
import { CommandBox } from '../components/CommandBox';
import { OpenChatGPTButton } from '../components/OpenChatGPTButton';
import { PabloBuddy } from '../components/PabloBuddy';
import { isOpenChatGPTCommand, openChatGPT } from '../utils/openChatGPT';

type BuddyState = 'idle' | 'opening' | 'unknown';

export function HomeScreen() {
  const [buddyState, setBuddyState] = useState<BuddyState>('idle');
  const [message, setMessage] = useState('Hey Sharva 👋 What should I open?');

  function handleOpenChatGPT() {
    setBuddyState('opening');
    setMessage('Opening ChatGPT, boss 😄');
    window.setTimeout(() => openChatGPT(), 450);
  }

  function handleCommand(command: string) {
    if (isOpenChatGPTCommand(command)) {
      handleOpenChatGPT();
      return;
    }

    setBuddyState('unknown');
    setMessage('I only know how to open ChatGPT in v0.1 😄');
  }

  return (
    <main className="pb-shell">
      <section className="pb-card" aria-label="Pablo Buddy launcher">
        <h1 className="pb-title">Pablo Buddy</h1>
        <p className="pb-version">v0.1</p>
        <PabloBuddy state={buddyState} />
        <p className="pb-status">{message}</p>
        <p className="pb-subtitle">Tap the button or type “open chatgpt”.</p>
        <OpenChatGPTButton onOpen={handleOpenChatGPT} />
        <CommandBox onSubmitCommand={handleCommand} />
      </section>
    </main>
  );
}
