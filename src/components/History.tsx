import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, LayoutGrid, CirclePlus, History as HistoryIcon } from 'lucide-react';

export default function History() {
  const navigate = useNavigate();

  const projects = [
    { id: 1, title: 'Sleeping Fox', date: 'Oct 24, 2023', tag: 'Vector', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCxJQSonFHD0esSEbzlCqnW1SY_KvNL7BP6KIAWhhySdaYXiOrxxlNmmD84F2CW1q1QFcgHQIq5TfeWWo9g6XvFujdJ6QVWmyGNiF-XfVm6X8trSCmUqR2jxMgLsUfuBK7ANmPXaqCWbXP4qxzFuG83UHT61GWoW5xjUdPBcXujQ7B1mjCoBlCOV5PZtIb2--QZ2CFtuxWDBm2JpiUGbkvDVEJRwmcHXVXRhMsAVbqIBYKC3cqbAJMTwe2EaM3zvCaZ0ESX-0hLkRgI' },
    { id: 2, title: 'Geometric Study', date: 'Oct 22, 2023', tag: 'Study', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA6sJpeTcWjSOh1su8wdzGPvGx-IMHnrugRdy1vH9JECR4HdC5_NvKpdU9FYzQUNMnEbuZ-aaSeArdL6bTB3jDD-jB0sg0EdJpgGNEqQxDNfF5elRI_QAsoZyyh2SQiBArC0WV7qVrHB8qggqu_gRhXe3ILO1pgDlO8FYqiivPl_iHfhTpCxAhOlxFzQ4kKrpbKnv1njUxXHJiv7Irvq4VOGFlymj4LTbD74ZJAetheTMFE_MN8UBNBQVfATbqu3uCv73FQjsoPUc6U' },
    { id: 3, title: 'Untitled 1', date: 'Oct 15, 2023', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA7jWCOziZ7eyh8x72kZMx5q2Y-wZ8sfY0BX8ukTdaBr1tD5EYaSlj1wjdWilJi3aJRzKsKfXg_JOIkXEmkPSaQbeNIGKUn9w502D8s8YaLS8M-c5gF4kXExOzZUD0nA1vRS2g6uSY-f0jdd8twN9UVey5vOSM0QOWMtwUlgDwrvu_RX3qAeEUSEfSWUV7vNbIQ8bNcmi2j2Vc7xwOPMIBEgXVTepodU35z4NpXOc_KdL8EukPY_nK8kc3lv2Moq92TdJAS18hTTxVw' },
    { id: 4, title: 'Fox Silhouette', date: 'Sep 30, 2023', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAuIM0n95wrlDzUFl1XEt-dvnrwsBb3AOS5OgAtUEGCjEJ2lf6d7EQg3p4NuftsMRP0gac3FZf5GS8nfsXbB4wFJZkJ_ChmxTn-5p6FG_YAX-G_JUt4R2bz9Fw9udQbDq97mRziv1J__hioUwaDlOuJ0aGaj1DW8TIKCZzqmPJqVCr7YK-Eb3TY-Ggcpv-rfQNQ96WiPl8bZNYvGDbmhXnjnLKyRaegWnvpXGvlOnEYoLLrfQGCgbN81bCjZgCPYnBozzXsUa-wD8Rn' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-surface-container-highest to-secondary/30 pb-36">
      <header className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-xl shadow-sm px-6 py-4">
        <div className="flex items-center gap-4 max-w-7xl mx-auto">
          <button onClick={() => navigate('/')} className="p-2 rounded-full hover:bg-surface-container-high transition-colors">
            <ArrowLeft className="w-6 h-6 text-on-surface" />
          </button>
          <h1 className="text-2xl font-bold tracking-tight text-on-surface">History</h1>
        </div>
      </header>

      <main className="pt-24 px-4 max-w-7xl mx-auto">
        <div className="flex flex-col gap-4 mb-8">
          <div className="space-y-1">
            <span className="text-on-surface-variant font-bold text-[10px] tracking-[0.05em] uppercase px-1">Your Creative Journey</span>
            <h2 className="text-primary text-3xl font-extrabold tracking-tight">Recent Projects</h2>
          </div>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant/60" />
            <input 
              type="text" 
              placeholder="Filter history..." 
              className="w-full bg-surface-container-highest border-none rounded-full py-3 pl-12 pr-6 focus:ring-2 focus:ring-secondary/20 transition-all text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {projects.map((project) => (
            <motion.div 
              key={project.id}
              whileTap={{ scale: 0.95 }}
              className="group flex flex-col bg-surface-container-highest rounded-2xl p-3 shadow-sm"
            >
              <div className="relative w-full aspect-square rounded-xl overflow-hidden mb-3 bg-surface-container-low">
                <img src={project.img} alt={project.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                {project.tag && (
                  <div className="absolute top-2 right-2 bg-surface-container-lowest/80 backdrop-blur-sm px-2 py-0.5 rounded-full">
                    <span className="text-[8px] font-bold tracking-widest uppercase text-on-secondary-container">{project.tag}</span>
                  </div>
                )}
              </div>
              <div className="px-1">
                <h3 className="text-on-secondary-container font-bold text-sm leading-tight mb-0.5 truncate">{project.title}</h3>
                <p className="text-on-surface-variant text-[10px] font-medium opacity-80">{project.date}</p>
              </div>
            </motion.div>
          ))}

          <div className="col-span-2 bg-surface-container-lowest rounded-2xl p-6 flex flex-col items-center text-center gap-4 shadow-sm mt-4">
            <div className="w-20 h-20 rounded-full bg-surface-container-low flex items-center justify-center overflow-hidden">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQujc5EqWNA1bvM7TqoYuDJlZ2ejHn5P01wWz_ZvvROHTbIwjpm9vmMCkGHf5Rr2cXOLOOUdMd-_JILe5Elk7rPBmIId6U9ZP6WitSUTnVkc_Adb9gfF06y3ZWA_UIUQnBE0YWpITvinaweOSBcy36OVhJA2b9LmvRyCG4CXDScLB_H76aZd-2zQkqoMAqf9NkWF-kO2KEbhE2xzcIYLsUOP68IgkvTgIKu-6cY6cMXcUqNNncs75E7vHwBB4tVmWtWNJgU0yoxlCN" 
                alt="Fox portrait"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h4 className="text-xl font-extrabold text-primary mb-1">Keep creating!</h4>
              <p className="text-on-surface-variant text-xs leading-relaxed mb-4">Your history is looking great. Start a new piece today.</p>
              <button 
                onClick={() => navigate('/canvas')}
                className="px-6 py-2.5 bg-secondary text-on-secondary text-sm font-bold rounded-full hover:brightness-110 transition-all active:scale-95"
              >
                Start New Drawing
              </button>
            </div>
          </div>
        </div>
      </main>

      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-8 pt-4 bg-white/80 backdrop-blur-2xl rounded-t-[3rem] shadow-lg">
        <button onClick={() => navigate('/gallery')} className="flex flex-col items-center justify-center text-on-surface-variant px-6 py-2 hover:text-primary transition-all">
          <LayoutGrid className="w-6 h-6 mb-1" />
          <span className="text-[10px] font-bold tracking-[0.05em] uppercase">불러오기</span>
        </button>
        <button onClick={() => navigate('/canvas')} className="flex flex-col items-center justify-center text-on-surface-variant px-6 py-2 hover:text-primary transition-all">
          <CirclePlus className="w-6 h-6 mb-1" />
          <span className="text-[10px] font-bold tracking-[0.05em] uppercase">새 캔버스</span>
        </button>
        <button className="flex flex-col items-center justify-center bg-primary-fixed text-on-secondary-container rounded-full px-6 py-2 transition-all">
          <HistoryIcon className="w-6 h-6 mb-1 fill-current" />
          <span className="text-[10px] font-bold tracking-[0.05em] uppercase">기록</span>
        </button>
      </nav>
    </div>
  );
}
