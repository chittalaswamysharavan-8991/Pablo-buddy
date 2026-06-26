import { FormEvent, useState } from 'react';

type CommandBoxProps = {
  onSubmitCommand: (command: string) => void;
};

export function CommandBox({ onSubmitCommand }: CommandBoxProps) {
  const [command, setCommand] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmitCommand(command);
    setCommand('');
  }

  return (
    <form className="pb-command" onSubmit={handleSubmit}>
      <input
        value={command}
        onChange={(event) => setCommand(event.target.value)}
        placeholder="Type open chatgpt"
        aria-label="Command"
        autoComplete="off"
        inputMode="text"
      />
      <button type="submit" aria-label="Run command">
        Go
      </button>
    </form>
  );
}
