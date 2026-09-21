import React from 'react';
import { Sparkles, AlertCircle, Tag, X } from 'lucide-react';
import { useDorm } from '../context/useDorm';

export const AnnouncementBar: React.FC = () => {
  const { state, updateAnnouncement } = useDorm();
  const { announcement } = state;

  if (!announcement.active || !announcement.message) {
    return null;
  }

  const getIcon = () => {
    switch (announcement.type) {
      case 'urgent':
        return <AlertCircle className="w-3.5 h-3.5 text-amber-300 animate-pulse shrink-0" />;
      case 'offer':
        return <Tag className="w-3.5 h-3.5 text-[#C89A3D] shrink-0" />;
      default:
        return <Sparkles className="w-3.5 h-3.5 text-[#C89A3D] shrink-0" />;
    }
  };

  return (
    <aside 
      aria-label="Important Announcement from Hostel Management"
      className="bg-[#071912] text-[#F7F4EC] border-b border-[#C89A3D]/30 py-2 px-4 relative z-50 text-xs shadow-inner"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 mx-auto text-center font-medium">
          {getIcon()}
          <span className="text-[#C89A3D] font-mono uppercase tracking-widest text-[10px] hidden sm:inline">
            Host Bulletin &bull;
          </span>
          <span className="text-[12px] text-[#F7F4EC]/95 tracking-wide">
            {announcement.message}
          </span>
        </div>

        <button
          onClick={() => updateAnnouncement({ active: false })}
          type="button"
          className="text-[#F7F4EC]/60 hover:text-[#F7F4EC] p-1 rounded transition-colors shrink-0"
          title="Dismiss bulletin"
          aria-label="Dismiss bulletin"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </aside>
  );
};
