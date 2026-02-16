import { useState } from "react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Card } from "./ui/card";
import { StickyNote, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface QuickNoteProps {
  habitName: string;
  onSave: (note: string) => void;
  onSkip: () => void;
}

const QUICK_NOTES = [
  "Felt great! 💪",
  "A bit challenging 😅",
  "Perfect timing ⏰",
  "Struggled today 😔",
  "Easy peasy! ✨",
  "Needed motivation 🎯",
];

export function QuickNote({ habitName, onSave, onSkip }: QuickNoteProps) {
  const [note, setNote] = useState("");
  const [showCustom, setShowCustom] = useState(false);

  const handleQuickNote = (quickNote: string) => {
    onSave(quickNote);
  };

  const handleCustomSave = () => {
    if (note.trim()) {
      onSave(note.trim());
    } else {
      onSkip();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
      onClick={onSkip}
    >
      <Card
        className="w-full max-w-md p-6 space-y-4 bg-card"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <StickyNote className="w-5 h-5 text-primary" />
            <div>
              <h3 className="text-foreground">How did it go?</h3>
              <p className="text-sm text-muted-foreground">{habitName}</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onSkip}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        {!showCustom ? (
          <>
            <div className="grid grid-cols-2 gap-2">
              {QUICK_NOTES.map((quickNote) => (
                <Button
                  key={quickNote}
                  variant="outline"
                  onClick={() => handleQuickNote(quickNote)}
                  className="h-auto py-3 text-sm"
                >
                  {quickNote}
                </Button>
              ))}
            </div>
            <Button
              variant="ghost"
              onClick={() => setShowCustom(true)}
              className="w-full"
            >
              Write custom note
            </Button>
          </>
        ) : (
          <>
            <Textarea
              placeholder="How did this habit feel today?"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="min-h-24 bg-input-background"
              autoFocus
            />
            <div className="flex gap-2">
              <Button variant="outline" onClick={onSkip} className="flex-1">
                Skip
              </Button>
              <Button onClick={handleCustomSave} className="flex-1">
                Save Note
              </Button>
            </div>
          </>
        )}
      </Card>
    </motion.div>
  );
}
