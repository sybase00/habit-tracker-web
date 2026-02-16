import { DEFAULT_EMOJIS } from '../models/types';

interface EmojiPickerProps {
  selected: string;
  onSelect: (emoji: string) => void;
}

export default function EmojiPicker({ selected, onSelect }: EmojiPickerProps) {
  return (
    <div className="grid grid-cols-5 gap-2">
      {DEFAULT_EMOJIS.map((emoji) => (
        <button
          key={emoji}
          onClick={() => onSelect(emoji)}
          className={`w-12 h-12 flex items-center justify-center text-2xl rounded-xl transition-colors duration-200 ${
            selected === emoji
              ? 'bg-warm-beige-light ring-2 ring-warm-beige'
              : 'bg-warm-gray hover:bg-light-gray'
          }`}
        >
          {emoji}
        </button>
      ))}
    </div>
  );
}
