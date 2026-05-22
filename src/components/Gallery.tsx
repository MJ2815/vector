import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, Plus, Folder, ChevronRight, MoreVertical, LayoutGrid, CirclePlus, History as HistoryIcon } from 'lucide-react';

export default function Gallery() {
  const navigate = useNavigate();

  const recentCanvases = [
    { 
      id: 1, 
      title: 'Midnight_Vulpine.art', 
      date: 'Modified Oct 24, 2023', 
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCDmwJcxbkzhehdJaIQA5_a0BRC-c7shUfxuPRCUJ578i5XzAqGPfR9YO_1wZWtWjDTA2EiFPcB_mVaz0QM3Jqtvr6T4ofoGmSEmgcSI8YLkNTSTtD52tr1ibti8CB9yM-bTSSJIKNIwlTGwBQ1HFtMp5jhHNYFjT8GA3_cdch-0qPm6bc_V1B4eq8giFiZHEkxYxQbTkWCpcwVlUnbuSRRp3PsOA8P0u-Tn7-S5yBFzzifP1_O-wKtrfUet9jq5Mv1mobCcyopCjTM',
      span: 'col-span-2'
    },
    { 
      id: 2, 
      title: 'Geometric_Flow.art', 
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAqAQsw1_yPCLxiLxk-LYs28etzlYsYm7-a494iorfnc90zSHTFdecF6X6Z5-1SXuhwg-1g7lM1Bzj_ZEvhbT7igZgFbpZvOkP_Fjq6rSYQ5orRwjL7pExMcvfx-5sgZVo-qSo671CTxlz4Y2Pq5plrqs7_q3EfTTpBgD_vLzGhabxRds01i2yTChLykNMEVQgygOC_nDGUVeViEdTXvkqcTIg7g1ZZkOwqvvOFPel8MfzbWFPOLpfoh2YhAmtA0FgVFzR6wx6o3or1'
    },
    { 
      id: 3, 
      title: 'Chrome_Study.art', 
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBLOuPYcF80JqaPxX82p1g_NOBBjzGd2qKLC3tDAunRGXA_vJJmB8vfVOV2fSMZWTWaP6zo3s5EHECmuMWgRRp4oXawRg2radR6iB3pYtRjFZ2WWdk4UI8eP2cw2VJ49n7A0FOwLBRyCzOTCgBdWXbgtcpdoLQFwn8vsUGN5P5noGy0L30qLtrHfzN1AkG3crfK1sjOQJ-Ak8DslOrXfk9Bq-XBS2LJkXF7whphTnXZtAVUxbMmqgx3yAHFA8Dsg-gyDom6AJS8jmxH'
    },
  ];

  const directories = [
    { name: 'Character_Sketches', info: '12 Files • 24.5 MB', type: 'folder' },
    { name: 'Assets_Final', info: '48 Files • 1.2 GB', type: 'folder' },
    { name: 'Vulpine_Logo_Dark.png', info: 'Oct 20, 2023 • 4.2 MB', type: 'file', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAu--XBcK5pRWySyt9Sh7tQS-uuVqj8Cl6V9ZV9Nr0ksqBAaa7lDIU7JZ8rmJ7n1Ebvw37wElS7sMk9Tj4wyvej2-OWZ-EsO1Ob55ZPWexozXc0u9gXQtfNVfIJW7zzyxmu4D6NKLOp_XzWzyHdu0uy45C3_B5Z3Fjgp4x37P63ssBasWOEI7YeDTj7g4ljDBA32MgDGOMg9GAYvuhfVNWhLCxDmhbmqXGMMFhJ8IhAC8Hg0c_3ICq28ao45_-s0VFvDREFVZbm4HS3' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-surface-container-highest to-surface pb-32">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl px-6 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/')} className="p-2 rounded-full hover:bg-surface-container-high transition-colors">
            <ArrowLeft className="w-6 h-6 text-secondary" />
          </button>
          <h1 className="text-xl font-bold text-on-surface">불러오기</h1>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2 rounded-full hover:bg-surface-container-high transition-colors">
            <Search className="w-6 h-6 text-secondary" />
          </button>
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-sm">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCow7iH0LkwVzilQnMl6CjBxWgMOvtSfyVx7et8VUUIGchnOv2CA1RjCUnTNA7ivbWhQFumlAU-SqYhYb4Q5FF_f3pKB2tXlThdhWE-DtEIrylGUijMSYMSRUt8W0SabgKEjkQXpnYQgn7Z7J-LmFGjRaMe_I5Y9pd9M_fWIz4aLQHa0l800gSwIzhlxHThzQ56Mf1NWQHeC7pErQweThzesu_Yzfo9n_5ek9KNDtgubvGgIik_pGoQTBsf5NWBtC_vObf1A7wk0sWN" alt="Avatar" referrerPolicy="no-referrer" />
          </div>
        </div>
      </header>

      <main className="px-6 pt-6 max-w-2xl mx-auto space-y-8">
        <section className="space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant/60" />
            <input 
              type="text" 
              placeholder="Search files..." 
              className="w-full bg-surface-container-highest border-none rounded-full py-4 pl-12 pr-6 focus:ring-2 focus:ring-secondary/20 transition-all"
            />
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
            {['Recent', 'Images', 'Canvases'].map((tab, i) => (
              <button 
                key={tab}
                className={`px-6 py-2 rounded-full text-xs font-bold tracking-widest uppercase whitespace-nowrap ${i === 0 ? 'bg-primary text-white' : 'bg-surface-container-low text-on-surface-variant border border-outline-variant/10'}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </section>

        <section>
          <div className="flex justify-between items-end mb-6">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">Recent Canvases</h2>
            <button className="text-xs font-extrabold text-primary hover:underline">View All</button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {recentCanvases.map((canvas) => (
              <motion.div 
                key={canvas.id}
                whileHover={{ scale: 1.02 }}
                className={`${canvas.span || ''} group relative h-40 bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm`}
              >
                <img src={canvas.img} alt={canvas.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent text-white">
                  <p className="font-bold text-sm truncate">{canvas.title}</p>
                  {canvas.date && <p className="text-[10px] opacity-80">{canvas.date}</p>}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex justify-between items-end mb-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">Directory</h2>
            <button className="flex items-center gap-1 bg-primary-fixed text-on-secondary-container px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider active:scale-95 transition-transform">
              <Plus className="w-4 h-4" />
              New Folder
            </button>
          </div>
          <div className="space-y-3">
            {directories.map((item) => (
              <div key={item.name} className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-lg shadow-sm group hover:bg-white transition-colors cursor-pointer">
                <div className="flex items-center gap-4">
                  {item.type === 'folder' ? (
                    <div className="w-12 h-12 flex items-center justify-center bg-secondary-fixed rounded-full text-secondary">
                      <Folder className="w-6 h-6 fill-current" />
                    </div>
                  ) : (
                    <div className="w-12 h-12 bg-white rounded-lg overflow-hidden border border-surface-container-high p-1">
                      <img src={item.img} alt={item.name} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                    </div>
                  )}
                  <div>
                    <p className="font-bold text-on-surface text-sm">{item.name}</p>
                    <p className="text-[10px] text-on-surface-variant uppercase tracking-tighter">{item.info}</p>
                  </div>
                </div>
                {item.type === 'folder' ? (
                  <ChevronRight className="w-5 h-5 text-outline-variant group-hover:text-secondary transition-colors" />
                ) : (
                  <button className="p-2 text-outline-variant hover:text-secondary">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>

      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-8 pt-4 bg-white/80 backdrop-blur-2xl rounded-t-[3rem] shadow-lg">
        <button className="flex flex-col items-center justify-center bg-primary-fixed text-on-secondary-container rounded-full px-6 py-2 transition-all">
          <LayoutGrid className="w-6 h-6 mb-1 fill-current" />
          <span className="text-[10px] font-bold tracking-[0.05em] uppercase">불러오기</span>
        </button>
        <button onClick={() => navigate('/canvas')} className="flex flex-col items-center justify-center text-on-surface-variant px-6 py-2 hover:text-primary transition-all">
          <CirclePlus className="w-6 h-6 mb-1" />
          <span className="text-[10px] font-bold tracking-[0.05em] uppercase">새 캔버스</span>
        </button>
        <button onClick={() => navigate('/history')} className="flex flex-col items-center justify-center text-on-surface-variant px-6 py-2 hover:text-primary transition-all">
          <HistoryIcon className="w-6 h-6 mb-1" />
          <span className="text-[10px] font-bold tracking-[0.05em] uppercase">기록</span>
        </button>
      </nav>
    </div>
  );
}
