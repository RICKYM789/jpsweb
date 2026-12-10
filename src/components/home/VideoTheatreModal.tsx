import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { INDUSTRIAL_EASE } from '../motion/MotionPrimitives';

interface VideoTheatreModalProps {
  youtubeId: string | null;
  title?: string;
  onClose: () => void;
}

export const VideoTheatreModal: React.FC<VideoTheatreModalProps> = ({
  youtubeId,
  title,
  onClose,
}) => {
  return (
    <AnimatePresence>
      {youtubeId && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] bg-black/85 backdrop-blur-lg flex items-center justify-center p-4"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title || 'Machine Video Demo'}
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.25, ease: INDUSTRIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-3xl bg-[#0D1017] border border-white/15 overflow-hidden shadow-[0_32px_100px_rgba(0,0,0,0.9)]"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-amber-400">
                  J.P.S. Industries • Machine Demo
                </div>
                <h3 className="font-display font-bold text-white text-base sm:text-lg">
                  {title || 'Machinery Working Video'}
                </h3>
              </div>
              <button
                onClick={onClose}
                aria-label="Close video"
                className="p-2 rounded-xl bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative aspect-video bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`}
                title={title || 'JPS Industries Machine Video'}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
