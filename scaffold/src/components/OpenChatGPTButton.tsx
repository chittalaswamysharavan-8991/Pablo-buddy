type OpenChatGPTButtonProps = {
  onOpen: () => void;
};

export function OpenChatGPTButton({ onOpen }: OpenChatGPTButtonProps) {
  return (
    <button className="pb-button" type="button" onClick={onOpen}>
      Open ChatGPT
    </button>
  );
}
