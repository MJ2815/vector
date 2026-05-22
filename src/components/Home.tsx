import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Plus, FolderOpen, History, CircleHelp } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();

  const menuItems = [
    { label: '새 캔버스', icon: Plus, path: '/canvas' },
    { label: '불러오기', icon: FolderOpen, path: '/gallery' },
    { label: '기록', icon: History, path: '/history' },
    { label: '튜토리얼', icon: CircleHelp, path: '#' },
  ];

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-6 bg-gradient-to-b from-surface-container-low via-surface-dim to-secondary">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex-1 flex items-center justify-center w-full max-w-sm"
      >
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdO6sAqMeSu2SnV1BsrkDO2u30SgAce9dvHM326NGDaj9w1hUcMq8BIZnSk9icPGyASHCPUZB8XRrWX-1j_-1pO9aF6ti6-Yrcaq0BXXQS15E9ngRf5bqUMXr6_HI-VWklEzsxXwj_SC2P0KqvilYV3VS3ujUZmZc5mVh1KBueARzXj3cfQ0HOiefgJiE-8DKO0sL78YTp2OYzcAzWUTPyH8nBsVvmjaZJ6Ob26ItOEa91lBXdvqCsNPxkJAck6czqjRmGkuTsGIiV" 
          alt="Cute white fox mascot"
          className="w-2/3 object-contain drop-shadow-2xl"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      <div className="w-full max-w-xs space-y-4 mb-12">
        {menuItems.map((item, index) => (
          <motion.button
            key={item.label}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => item.path !== '#' && navigate(item.path)}
            className="w-full py-4 px-6 bg-primary-fixed text-on-secondary-container rounded-2xl shadow-lg flex items-center justify-center gap-3 font-bold text-lg hover:bg-white/50 transition-all active:scale-95"
          >
            <item.icon className="w-6 h-6" />
            {item.label}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
