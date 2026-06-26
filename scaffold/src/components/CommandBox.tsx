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
        placeholder="Type a command..."
        aria-label="Command"
      />
      <button type="submit" aria-label="Run command">↗</button>
    </form>
  );
}
