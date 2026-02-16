import { motion, AnimatePresence } from "motion/react";

interface PointsPopupProps {
  show: boolean;
  points: number;
  x: number;
  y: number;
}

export function PointsPopup({ show, points, x, y }: PointsPopupProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed pointer-events-none z-50"
          style={{ left: x, top: y }}
          initial={{ opacity: 0, y: 0, scale: 0.5 }}
          animate={{ opacity: 1, y: -60, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="text-2xl font-bold text-primary drop-shadow-lg">
            +{points} XP
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
