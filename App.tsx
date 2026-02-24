
import React, { useState, useMemo, useEffect } from 'react';
import { Search, Plus, Sparkles, Filter, Github, Twitter, LayoutGrid, List } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PromptReference, Category } from './types';
import { INITIAL_DATA, CATEGORIES } from './constants';
import PromptCard from './components/PromptCard';
import PromptModal from './components/PromptModal';
import AddReferenceModal from './components/AddReferenceModal';

const App: React.FC = () => {
  const [references, setReferences] = useState<PromptReference[]>(INITIAL_DATA);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [selectedRef, setSelectedRef] = useState<PromptReference | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredReferences = useMemo(() => {
    return references.filter(ref => {
      const matchesSearch = ref.prompt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          ref.author.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || ref.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [references, searchQuery, selectedCategory]);

  const handleAddReference = (newRef: PromptReference) => {
    setReferences(prev => [newRef, ...prev]);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-blue-500/30">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-lg border-b border-white/10 py-3' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20 group-hover:rotate-12 transition-transform">
              <Sparkles className="text-white" size={24} />
            </div>
            <span className="text-xl font-black tracking-tighter">PROMPT<span className="text-blue-500">VAULT</span></span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Explore</a>
            <a href="#" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Community</a>
            <a href="#" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Pricing</a>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsAddModalOpen(true)}
              className="flex items-center gap-2 px-5 py-2.5 bg-white text-black rounded-full font-bold text-sm hover:bg-gray-200 transition-all active:scale-95 shadow-lg shadow-white/5"
            >
              <Plus size={18} />
              Add Reference
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="pt-32 pb-16 px-4 md:px-8 max-w-7xl mx-auto text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-black tracking-tight mb-6 bg-gradient-to-b from-white to-gray-500 bg-clip-text text-transparent"
        >
          The Ultimate AI <br /> Prompt Playbook
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12"
        >
          Discover, copy, and remix high-quality AI image prompts from the world's best creators. Powered by Gemini for intelligent prompt enhancement.
        </motion.p>

        {/* Search & Filter Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-3xl mx-auto space-y-6"
        >
          <div className="relative group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-blue-500 transition-colors" size={20} />
            <input
              type="text"
              placeholder="Search prompts, styles, or creators..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#121212] border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-white placeholder:text-gray-600 focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all shadow-2xl"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                  selectedCategory === cat 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>
      </header>

      {/* Main Content Grid */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 pb-24">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <LayoutGrid size={20} className="text-blue-500" />
            Featured Prompts
          </h2>
          <div className="flex items-center gap-2 bg-white/5 p-1 rounded-lg border border-white/5">
            <button className="p-1.5 bg-white/10 rounded text-white"><LayoutGrid size={16} /></button>
            <button className="p-1.5 text-gray-500 hover:text-white transition-colors"><List size={16} /></button>
          </div>
        </div>

        {filteredReferences.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredReferences.map(ref => (
                <PromptCard 
                  key={ref.id} 
                  reference={ref} 
                  onClick={setSelectedRef} 
                />
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="py-32 text-center">
            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search size={32} className="text-gray-600" />
            </div>
            <h3 className="text-xl font-bold mb-2">No prompts found</h3>
            <p className="text-gray-500">Try adjusting your search or filters to find what you're looking for.</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 bg-black/50">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Sparkles className="text-blue-500" size={20} />
            <span className="font-bold tracking-tighter">PROMPTVAULT</span>
          </div>
          <p className="text-gray-500 text-sm">© 2024 PromptVault AI. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-500 hover:text-white transition-colors"><Twitter size={20} /></a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors"><Github size={20} /></a>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <PromptModal 
        reference={selectedRef} 
        onClose={() => setSelectedRef(null)} 
      />
      
      <AddReferenceModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        onAdd={handleAddReference}
      />
    </div>
  );
};

export default App;
