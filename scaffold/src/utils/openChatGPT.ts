const CHATGPT_URL = 'https://chatgpt.com';

const OPEN_CHATGPT_COMMANDS = new Set([
  'open chatgpt',
  'chatgpt',
  'open gpt',
]);

export function isOpenChatGPTCommand(command: string): boolean {
  return OPEN_CHATGPT_COMMANDS.has(command.trim().toLowerCase());
}

export function openChatGPT() {
  window.location.href = CHATGPT_URL;
}
