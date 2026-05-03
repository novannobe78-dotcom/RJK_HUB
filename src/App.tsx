import { 
  Menu, 
  Bell, 
  Search, 
  LayoutGrid, 
  UtensilsCrossed, 
  WashingMachine, 
  ShoppingBasket, 
  Cpu, 
  MoreHorizontal,
  PlusCircle,
  MessageCircle,
  Home,
  Store,
  User,
  ShoppingCart,
  MessageSquareText,
  X,
  Send,
  Pencil,
  Trash2,
  Truck,
  Settings,
  ChevronRight,
  ChevronDown,
  ChevronLeft,
  Heart,
  MapPin,
  ExternalLink,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

const CATEGORIES = [
  { id: 'semua', name: 'Semua', icon: LayoutGrid, active: true },
  { id: 'kuliner', name: 'Kuliner', icon: UtensilsCrossed },
  { id: 'laundry', name: 'Laundry', icon: WashingMachine },
  { id: 'sembako', name: 'Sembako', icon: ShoppingBasket },
  { id: 'elektronik', name: 'Elektronik', icon: Cpu },
  { id: 'lainnya', name: 'Lainnya', icon: MoreHorizontal },
];

const TOWERS = ['Semua Area', 'Tower A', 'Tower B', 'Tower C'];

const PRODUCTS = [
  {
    id: 1,
    name: 'Nasi Goreng Spesial Pak Kumis',
    category: 'Kuliner',
    price: 'Rp 15.000',
    tower: 'Tower A',
    location: 'Lantai 3, Unit 12',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQc2PJH03ObD2RJf2VU1J8VEiBQogkr-5tvRtwqMkRhBseqfmbSAFwLvupK5htgGOxPEmDbW_Y5k_EM82MHvei7CHSdk2JrEeLBgJbh6zpxAxtwtyb_G_ojnjBg9qm622XgmKsNcJGLe0Yi5o8s0gFQ2tqo3fPtVsh41YALyyrr2IdzMexUMycm3f2nUClQLI8d9pllqqaPfLzFTEhhsSWSs8k3ch54ef3rMpuXLZbSUCqHUPVyyuyz0IkmMQqRc4HREzGdsFEZWA',
    description: 'Nasi goreng buatan Pak Kumis yang sudah melegenda di rusun ini. Diracik dengan bumbu rahasia, disajikan lengkap dengan telur ceplok mendesis, timun segar, dan kerupuk udang renyah. Rasa gurih dan manisnya pas di lidah.',
    seller: {
      name: 'Pak Kumis',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100&h=100',
      verified: true
    },
    action: 'Beli',
    icon: ShoppingCart,
    hasChat: true
  },
  {
    id: 2,
    name: 'Laundry Kilat 1 Hari Selesai',
    category: 'Jasa',
    price: 'Rp 8.000',
    unit: '/kg',
    tower: 'Tower B',
    location: 'Lantai Ground, Unit 05',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAe03Q7gEjw7ykDAj-dh4WOgyYN2q1WeYTUY3sxK3IUSvCGyPMF77txsxDoQWtYIlVI99f1cULhV5jAbjLPESEYCiuGtRjQyvzKPR40q8TS1XQUFB-6TmTKlx_dfwxuOsR8dwVHkOspHeNeaLCodRVeBZt9tfQr8nzx2j16xdURYXJovdg5W1G-AykBZc7PdhNuI4FqUCwotTIIr3qrOPFh-51CJlpHsTVaJN_mvfK8jnHWh4XklH3m6TbiAw5N9mvPLBSVBpbTihc',
    description: 'Layanan cuci lipat super cepat. Dijamin bersih, wangi, dan rapi dalam waktu kurang dari 24 jam. Menggunakan deterjen berkualitas dan mesin modern yang tidak merusak serat pakaian.',
    seller: {
      name: 'Laundry Mama',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100&h=100',
      verified: true
    },
    action: 'Chat',
    icon: MessageSquareText,
    isService: true
  },
  {
    id: 3,
    name: 'Paket Sayur Sop Segar',
    category: 'Sembako',
    price: 'Rp 12.000',
    tower: 'Tower C',
    location: 'Lantai 1, Unit 42',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCZoLLBrgK5P7fpjWnxMQI7AMSlPqxYzPVE7-Tt_VK171Y_Fhi2k9YkwN0nev9uNTGWziEEKpTgo8_yGfa2j5H41Ld0yuZK1mJ3bwIRxs1cEHXSdtAcsTVl8Top_sa1ODBmlpgvgG8trYg7RDOgryYhiJNQMhlQOTrlB3cOqxMDPYnzAa1VNFHT2ZxZh5cvP80R9IbqppBYAekMfrsMlRT0YRBzbNt8AJ8lgW6WireK4IIB9VUhJZNJ2ylSR_s5LQBIgOX_7K3gHuI',
    description: 'Satu paket lengkap berisi wortel, buncis, kentang, daun seledri, dan kol yang masih sangat segar. Sudah dibungkus rapi, tinggal cemplung saja. Cocok untuk sarapan sehat keluarga.',
    seller: {
      name: 'Warung Ibu Eni',
      image: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?auto=format&fit=crop&q=80&w=100&h=100',
      verified: true
    },
    action: 'Beli',
    icon: ShoppingCart,
    hasChat: true
  },
  {
    id: 4,
    name: 'Servis AC & Cuci Kipas',
    category: 'Jasa',
    price: 'Mulai Rp 50k',
    tower: 'Tower A',
    location: 'Lantai 5, Unit 08',
    image: '',
    description: 'Terima jasa servis AC berisik, kurang dingin, atau cuci AC rutin. Tersedia juga jasa pembersihan kipas angin agar udara kembali sejuk dan bebas debu. Teknisi berpengalaman dan jujur.',
    seller: {
      name: 'Mandiri Teknik',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100&h=100',
      verified: true
    },
    action: 'Chat',
    icon: MessageSquareText,
    isService: true,
    placeholder: true
  }
];

export default function App() {
  const [activeTower, setActiveTower] = useState('Semua Area');
  const [activeTab, setActiveTab] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState<typeof PRODUCTS[0] | null>(null);
  const [viewingProduct, setViewingProduct] = useState<typeof PRODUCTS[0] | null>(null);
  const [isStoreOpen, setIsStoreOpen] = useState(true);

  const handleChat = (product: typeof PRODUCTS[0]) => {
    setSelectedProduct(product);
  };

  const renderHome = () => (
    <main className="max-w-4xl mx-auto px-5 pt-4">
      {/* Search Bar */}
      <section className="mb-6">
        <div className="relative flex items-center w-full h-[56px] rounded-xl bg-white border border-emerald-200 shadow-md focus-within:border-emerald-600 focus-within:ring-2 focus-within:ring-emerald-600/20 overflow-hidden transition-all duration-300">
          <Search className="ml-4 mr-2 text-emerald-600" size={20} />
          <input 
            type="text" 
            placeholder="Cari makanan, jasa, atau barang..." 
            className="w-full h-full bg-transparent border-none focus:ring-0 text-base text-emerald-950 placeholder-emerald-700/60 outline-none"
          />
        </div>
      </section>

      {/* Tower Filters */}
      <section className="mb-6">
        <h2 className="text-xl font-bold text-emerald-950 mb-3 px-1">Area Kamu</h2>
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar scroll-smooth">
          {TOWERS.map((tower) => (
            <button
              key={tower}
              onClick={() => setActiveTower(tower)}
              className={`flex-shrink-0 h-10 px-6 rounded-full font-bold text-sm transition-all duration-200 active:scale-95 whitespace-nowrap shadow-sm
                ${activeTower === tower 
                  ? 'bg-emerald-700 text-white scale-105 shadow-md shadow-emerald-700/20' 
                  : 'bg-white text-emerald-800 border border-emerald-200 hover:bg-emerald-50'}`}
            >
              {tower}
            </button>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="mb-8">
        <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar snap-x">
          {CATEGORIES.map((cat) => (
            <button key={cat.id} className="snap-start flex flex-col items-center gap-2 group min-w-[72px]">
              <div className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 shadow-md
                ${cat.active 
                  ? 'bg-emerald-700 text-white' 
                  : 'bg-white text-emerald-700 border border-emerald-200 group-hover:bg-emerald-50'}`}>
                <cat.icon size={26} />
              </div>
              <span className={`text-[11px] font-extrabold tracking-widest uppercase text-center 
                ${cat.active ? 'text-emerald-950' : 'text-emerald-800'}`}>
                {cat.name}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Recommendation Grid */}
      <section>
        <div className="flex items-center justify-between mb-4 px-1">
          <h2 className="text-xl font-bold text-emerald-950">Rekomendasi Warga</h2>
          <button className="text-emerald-700 font-extrabold text-sm hover:underline transition-all">Lihat Semua</button>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-5">
          <AnimatePresence>
            {PRODUCTS.map((product) => (
              <motion.div 
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                key={product.id}
                onClick={() => setViewingProduct(product)}
                className="bg-white rounded-2xl border border-emerald-100/50 overflow-hidden shadow-sm flex flex-col group cursor-pointer active:scale-[0.98] transition-all duration-300 hover:shadow-xl hover:shadow-emerald-900/5"
              >
                <div className="relative h-32 sm:h-44 bg-emerald-50/50 overflow-hidden">
                  {product.placeholder ? (
                    <div className="w-full h-full flex items-center justify-center text-emerald-200">
                      <motion.div 
                        animate={{ rotate: [0, 5, -5, 0] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                      >
                        <PlusCircle size={56} />
                      </motion.div>
                    </div>
                  ) : (
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  )}
                  <span className={`absolute top-3 right-3 text-[10px] font-black px-3 py-1 rounded-full shadow-lg text-white
                    ${product.tower === 'Tower A' ? 'bg-blue-600' : product.tower === 'Tower B' ? 'bg-purple-600' : 'bg-orange-600'}`}>
                    {product.tower}
                  </span>
                </div>
                <div className="p-4 flex flex-col flex-grow">
                  <div className="mb-2">
                    <span className="bg-emerald-100 text-emerald-900 text-[10px] font-black px-2 py-0.5 rounded-md uppercase tracking-widest">
                      {product.category}
                    </span>
                  </div>
                  <h3 className="text-[15px] font-extrabold text-emerald-950 line-clamp-2 mb-3 flex-grow leading-tight">
                    {product.name}
                  </h3>
                  <div className="mt-auto">
                    <div className="flex items-baseline gap-1 mb-3">
                      <span className="text-lg font-black text-emerald-800">{product.price}</span>
                      {product.unit && <span className="text-xs text-emerald-700 font-bold">{product.unit}</span>}
                    </div>

                    <div className="flex gap-2">
                      <button 
                        onClick={() => product.action === 'Chat' ? handleChat(product) : null}
                        className={`flex-grow h-10 rounded-xl font-black text-sm flex items-center justify-center gap-2 transition-all active:scale-95
                          ${product.action === 'Beli' 
                            ? 'bg-emerald-700 text-white hover:bg-emerald-800 shadow-lg shadow-emerald-700/30' 
                            : 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'}`}
                      >
                        <product.icon size={18} />
                        {product.action}
                      </button>
                      
                      {product.hasChat && (
                        <button 
                          onClick={() => handleChat(product)}
                          className="w-10 h-10 flex-shrink-0 bg-white text-emerald-700 border border-emerald-200 rounded-xl flex items-center justify-center hover:bg-emerald-50 transition-all active:scale-90 shadow-sm"
                          title="Chat Penjual"
                        >
                          <MessageCircle size={20} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>
    </main>
  );

  const renderMyShop = () => (
    <main className="max-w-4xl mx-auto px-5 pt-4 pb-12">
      {/* Store Status Card */}
      <section className="mb-6">
        <div className="bg-white p-6 rounded-3xl border border-emerald-100 shadow-sm flex items-center justify-between">
          <div>
            <h3 className="text-xl font-black text-emerald-950 mb-1">Status Toko</h3>
            <p className="text-sm text-emerald-700 font-medium">
              Saat ini toko Anda sedang {isStoreOpen ? 'buka' : 'tutup'}.
            </p>
          </div>
          <button 
            onClick={() => setIsStoreOpen(!isStoreOpen)}
            className={`w-14 h-8 rounded-full p-1 transition-colors duration-300 relative
              ${isStoreOpen ? 'bg-emerald-600' : 'bg-gray-300'}`}
          >
            <motion.div 
              animate={{ x: isStoreOpen ? 24 : 0 }}
              className="w-6 h-6 bg-white rounded-full shadow-sm"
            />
          </button>
        </div>
      </section>

      {/* Stats Summary */}
      <section className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white p-6 rounded-3xl border border-emerald-100 shadow-sm flex flex-col items-center text-center">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-700 mb-4">
            <Store size={24} />
          </div>
          <span className="text-3xl font-black text-emerald-950">12</span>
          <span className="text-[10px] font-black text-emerald-700 uppercase tracking-widest mt-1">Produk Aktif</span>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-emerald-100 shadow-sm flex flex-col items-center text-center">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-700 mb-4">
            <MessageSquareText size={24} />
          </div>
          <span className="text-3xl font-black text-emerald-950">28</span>
          <span className="text-[10px] font-black text-emerald-700 uppercase tracking-widest mt-1">Klik WA Hari Ini</span>
        </div>
      </section>

      {/* Add Button */}
      <button className="w-full h-16 bg-emerald-800 text-white rounded-3xl font-black text-lg flex items-center justify-center gap-3 shadow-xl shadow-emerald-900/20 active:scale-[0.97] transition-all mb-10">
        <PlusCircle size={24} />
        Tambah Produk Baru
      </button>

      {/* Product Management */}
      <section>
        <h2 className="text-xl font-extrabold text-emerald-950 mb-6 px-1">Produk Saya</h2>
        <div className="space-y-4">
          {PRODUCTS.filter(p => !p.placeholder).map((product) => (
            <div key={product.id} className="bg-white p-4 rounded-3xl border border-emerald-100 shadow-sm flex items-center gap-4">
              <div className="w-20 h-20 rounded-2xl bg-emerald-50 overflow-hidden flex-shrink-0">
                <img src={product.image} className="w-full h-full object-cover" />
              </div>
              <div className="flex-grow">
                <h4 className="font-extrabold text-emerald-950 leading-tight mb-1">{product.name}</h4>
                <p className="text-emerald-700 font-black text-sm mb-2">{product.price}</p>
                <span className="bg-emerald-50 text-emerald-700 text-[9px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider">
                  {product.category}
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <button className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center shadow-sm active:scale-90 transition-transform">
                  <Pencil size={18} />
                </button>
                <button className="w-10 h-10 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center shadow-sm active:scale-90 transition-transform">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );

  const renderProfile = () => (
    <main className="max-w-4xl mx-auto px-5 pt-4 pb-12">
      {/* Profile Info Card */}
      <section className="mb-6">
        <div className="bg-emerald-50/50 p-8 rounded-[40px] border border-emerald-100 flex flex-col items-center text-center">
          <div className="relative mb-4">
            <div className="w-32 h-32 rounded-full border-4 border-white shadow-xl overflow-hidden bg-white">
              <img 
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=256&h=256" 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
            <button className="absolute bottom-1 right-1 w-10 h-10 bg-emerald-700 text-white rounded-full border-4 border-white flex items-center justify-center shadow-lg active:scale-90 transition-transform">
              <Pencil size={18} />
            </button>
          </div>
          <h3 className="text-2xl font-black text-emerald-950 mb-1">Budi Santoso</h3>
          <p className="text-emerald-700 font-medium mb-4">budisantoso@example.com</p>
          <div className="bg-emerald-100 text-emerald-800 text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest flex items-center gap-2">
            <CheckCircle2 size={12} />
            Warga Terverifikasi
          </div>
        </div>
      </section>

      {/* Address Section */}
      <section className="mb-6">
        <div className="bg-white p-6 rounded-[32px] border border-emerald-50 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <Truck size={20} />
            </div>
            <h3 className="text-lg font-black text-emerald-950">Alamat Pengiriman (Internal Rusun)</h3>
          </div>
          
          <div className="space-y-5">
            <div>
              <label className="text-[10px] font-black text-emerald-800 uppercase tracking-widest mb-2 block">Tower</label>
              <div className="relative">
                <select className="w-full h-14 bg-emerald-50 border-none rounded-2xl px-5 text-emerald-950 font-bold appearance-none focus:ring-2 focus:ring-emerald-500/20 outline-none">
                  <option>Pilih Tower</option>
                  <option>Tower A</option>
                  <option>Tower B</option>
                  <option>Tower C</option>
                </select>
                <ChevronDown size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-emerald-700 pointer-events-none" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-black text-emerald-800 uppercase tracking-widest mb-2 block">Lantai (1-16)</label>
                <input type="text" placeholder="Contoh: 8" className="w-full h-14 bg-emerald-50 border-none rounded-2xl px-5 text-emerald-950 font-bold focus:ring-2 focus:ring-emerald-500/20 placeholder:text-emerald-200 outline-none" />
              </div>
              <div>
                <label className="text-[10px] font-black text-emerald-800 uppercase tracking-widest mb-2 block">Nomor Unit</label>
                <input type="text" placeholder="Contoh: 12" className="w-full h-14 bg-emerald-50 border-none rounded-2xl px-5 text-emerald-950 font-bold focus:ring-2 focus:ring-emerald-500/20 placeholder:text-emerald-200 outline-none" />
              </div>
            </div>

            <div>
              <label className="text-[10px] font-black text-emerald-800 uppercase tracking-widest mb-2 block">Catatan Pengiriman (Opsional)</label>
              <textarea 
                rows={3}
                placeholder="Contoh: Titip di pos satpam jika tidak ada orang." 
                className="w-full bg-emerald-50 border-none rounded-2xl p-5 text-emerald-950 font-medium focus:ring-2 focus:ring-emerald-500/20 placeholder:text-emerald-200 resize-none outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Settings Section */}
      <section className="mb-8">
        <div className="bg-white p-6 rounded-[32px] border border-emerald-50 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <Settings size={20} />
            </div>
            <h3 className="text-lg font-black text-emerald-950">Pengaturan</h3>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-extrabold text-emerald-950 mb-0.5">Notifikasi WhatsApp</h4>
                <p className="text-xs text-emerald-600 font-medium">Pembaruan pesanan & promo.</p>
              </div>
              <button className="w-14 h-8 bg-emerald-600 rounded-full p-1 relative">
                <div className="w-6 h-6 bg-white rounded-full shadow-sm translate-x-6" />
              </button>
            </div>

            <div className="h-px bg-emerald-50" />

            <button className="w-full flex items-center justify-between hover:bg-emerald-50 -mx-2 px-2 py-2 rounded-xl transition-colors">
              <div>
                <h4 className="font-extrabold text-emerald-950 mb-0.5 text-left">Ubah Kata Sandi</h4>
                <p className="text-xs text-emerald-600 font-medium text-left">Kelola keamanan akun Anda.</p>
              </div>
              <ChevronRight size={20} className="text-emerald-300" />
            </button>
          </div>
        </div>
      </section>

      {/* Submit Button */}
      <button className="w-full h-16 bg-emerald-800 text-white rounded-2xl font-black text-lg shadow-xl shadow-emerald-950/20 active:scale-95 transition-all">
        Simpan Perubahan
      </button>
    </main>
  );
  
  const renderProductDetail = (product: typeof PRODUCTS[0]) => (
    <div className="fixed inset-0 z-[100] bg-white overflow-y-auto no-scrollbar pb-24">
      {/* Product Image Header */}
      <div className="relative h-[45vh] w-full">
        {product.placeholder ? (
          <div className="w-full h-full bg-emerald-50 flex items-center justify-center text-emerald-200">
            <PlusCircle size={80} />
          </div>
        ) : (
          <img src={product.image} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        )}
        
        {/* Floating Controls */}
        <div className="absolute top-10 left-5 right-5 flex justify-between items-center">
          <button 
            onClick={() => setViewingProduct(null)}
            className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm shadow-xl flex items-center justify-center text-emerald-950 active:scale-90 transition-transform"
          >
            <ChevronLeft size={24} />
          </button>
          <button className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm shadow-xl flex items-center justify-center text-emerald-950 active:scale-90 transition-transform">
            <Heart size={24} />
          </button>
        </div>
      </div>

      {/* Content Container */}
      <div className="relative -mt-10 pt-10 pb-8 px-6 bg-white rounded-t-[40px] shadow-[-20px_0_40px_rgba(0,0,0,0.1)]">
        <h1 className="text-2xl font-black text-emerald-950 leading-tight mb-2">{product.name}</h1>
        <div className="flex items-center gap-3 mb-4">
          <span className="text-3xl font-black text-emerald-800">{product.price}</span>
          {product.unit && <span className="text-sm text-emerald-600 font-bold">{product.unit}</span>}
        </div>

        <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-800 px-4 py-2 rounded-xl text-xs font-black shadow-sm mb-8">
          <MapPin size={14} className="text-emerald-600" />
          {product.tower}, {product.location || 'Unit Belum Diset'}
        </div>

        <div className="h-px bg-emerald-100/50 w-full mb-8" />

        <div className="mb-10">
          <h3 className="text-lg font-black text-emerald-950 mb-4">Deskripsi Produk</h3>
          <p className="text-emerald-800/80 leading-relaxed font-medium">
            {product.description || 'Tidak ada deskripsi untuk produk ini.'}
          </p>
        </div>

        <div className="h-px bg-emerald-100/50 w-full mb-8" />

        <div className="mb-8">
          <h3 className="text-lg font-black text-emerald-950 mb-4">Informasi Penjual</h3>
          <div className="bg-white p-5 rounded-3xl border border-emerald-100 flex items-center gap-4 shadow-sm">
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 overflow-hidden flex-shrink-0">
              <img src={product.seller?.image} className="w-full h-full object-cover" />
            </div>
            <div className="flex-grow">
              <h4 className="font-extrabold text-emerald-950 text-lg mb-0.5">{product.seller?.name || 'Penjual Anonim'}</h4>
              <div className="flex items-center gap-1.5 text-emerald-700 text-[10px] font-black uppercase tracking-wider">
                <CheckCircle2 size={12} className="text-emerald-500" />
                Penjual Terverifikasi
              </div>
            </div>
            <button className="h-10 px-6 rounded-full bg-emerald-50 text-emerald-800 text-xs font-black hover:bg-emerald-100 transition-colors">
              Kunjungi
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-5 bg-white/80 backdrop-blur-xl border-t border-emerald-100 z-50">
        <button 
          onClick={() => handleChat(product)}
          className="w-full h-16 bg-emerald-800 text-white rounded-2xl font-black text-lg flex items-center justify-center gap-3 shadow-xl shadow-emerald-900/30 active:scale-95 transition-all"
        >
          <MessageSquareText size={24} />
          Pesan via WhatsApp
        </button>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return renderHome();
      case 'shop': return renderMyShop();
      case 'profile': return renderProfile();
      default: return renderHome();
    }
  };

  return (
    <div className="relative min-h-screen font-sans pb-24 pt-16 overflow-x-hidden">
      {/* Background with Blur - Increased overlay opacity for better text contrast */}
      <div className="fixed inset-0 -z-10 h-full w-full">
        <img 
          alt="Background" 
          src="https://lh3.googleusercontent.com/aida/ADBb0uiQ4aIDHvYyG39scbBaTvDEYD_31ZJ45M65GbUseNwjxBq2TiDlI7wOZoV9aZxSuXa32aZCRxEPkDE0eRo5pCmCtPe-F6v11yiPoZ77QSvBHCllUsiTvgFiDYeBZLaoXB9GDdpRwKcDRhj8fw3m9V_DjbMoyDdEUQ5yIWAyS8GTMucqdw6RfYrnn06qsBC49zIM_eQvqC4BbMixaXzmXDWAh1eAGQN_Sn1PE7_3w58iPRllm4t_UceN-WxToJ3M8K1PwUWaEI6kpg" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-white/90 backdrop-blur-[3px]" />
      </div>

      {/* Header */}
      <header className="fixed top-0 w-full z-40 bg-white/80 backdrop-blur-xl border-b border-emerald-100 shadow-sm flex items-center justify-between px-5 h-16">
        <button className="p-2 text-emerald-700 hover:bg-emerald-50 rounded-full transition-colors active:scale-95">
          <Menu size={24} />
        </button>
        <span className="font-display font-black text-lg text-emerald-900 tracking-tight">
          {activeTab === 'shop' ? 'Manajemen Toko' : activeTab === 'profile' ? 'Profil Saya' : 'Green Jagakarsa Hub'}
        </span>
        <button className="p-2 text-emerald-700 hover:bg-emerald-50 rounded-full transition-colors active:scale-95">
          <Bell size={24} />
        </button>
      </header>

      {/* Dynamic Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          transition={{ duration: 0.2 }}
        >
          {renderContent()}
        </motion.div>
      </AnimatePresence>

      {/* Product Detail Overlay */}
      <AnimatePresence>
        {viewingProduct && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[100]"
          >
            {renderProductDetail(viewingProduct)}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Panel Overlay */}
      <AnimatePresence>
        {selectedProduct && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="fixed inset-0 bg-emerald-950/40 backdrop-blur-sm z-[60]"
            />
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed bottom-0 left-0 right-0 h-[85vh] bg-white rounded-t-[32px] z-[70] flex flex-col shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between p-6 border-b border-emerald-50">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 shadow-inner">
                    <User size={24} />
                  </div>
                  <div>
                    <h4 className="font-black text-emerald-950 line-clamp-1">{selectedProduct.name}</h4>
                    <p className="text-[11px] text-emerald-700 font-black uppercase tracking-widest">Penjual {selectedProduct.tower}</p>
                  </div>
                </div>
                <button onClick={() => setSelectedProduct(null)} className="p-2 hover:bg-emerald-50 rounded-full transition-colors text-emerald-900">
                  <X size={24} />
                </button>
              </div>

              <div className="flex-grow p-6 space-y-6 overflow-y-auto bg-emerald-50/30">
                <div className="flex justify-start">
                  <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm max-w-[85%] border border-emerald-100">
                    <p className="text-[15px] text-emerald-950 font-medium">Halo! Ada yang bisa kami bantu mengenai <b className="text-emerald-700">{selectedProduct.name}</b>?</p>
                    <p className="text-[10px] text-emerald-400 font-bold mt-2 uppercase tracking-wide">Customer Support • 10:42 AM</p>
                  </div>
                </div>

                <div className="flex justify-end">
                  <div className="bg-emerald-700 text-white p-4 rounded-2xl rounded-tr-none shadow-xl max-w-[85%]">
                    <p className="text-[15px] font-medium">Hi, apakah ini masih tersedia?</p>
                    <p className="text-[10px] text-emerald-200 font-bold mt-2 uppercase tracking-wide">Anda • 10:45 AM</p>
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-emerald-50 bg-white pb-safe">
                <div className="flex items-center gap-3 bg-emerald-50 rounded-2xl px-5 h-14 border border-emerald-100">
                  <input 
                    type="text" 
                    placeholder="Tulis pesan..." 
                    className="flex-grow bg-transparent border-none focus:ring-0 text-[15px] text-emerald-950 placeholder-emerald-700/50"
                  />
                  <button className="text-emerald-700 hover:scale-110 transition-transform p-1">
                    <Send size={24} />
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 w-full bg-white/95 backdrop-blur-xl border-t border-emerald-100 h-22 flex justify-around items-center px-6 z-50 rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.05)] md:hidden">
        {[
          { id: 'home', label: 'Home', icon: Home },
          { id: 'search', label: 'Search', icon: Search },
          { id: 'shop', label: 'My Shop', icon: Store },
          { id: 'profile', label: 'Profile', icon: User },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center justify-center gap-2 transition-all duration-300 relative px-4
              ${activeTab === item.id ? 'text-emerald-700 scale-110' : 'text-emerald-300 hover:text-emerald-600'}`}
          >
            <item.icon size={26} fill={activeTab === item.id ? 'currentColor' : 'none'} strokeWidth={activeTab === item.id ? 2.5 : 2} />
            <span className="text-[10px] font-black uppercase tracking-[0.15em] leading-none">{item.label}</span>
            {activeTab === item.id && (
              <motion.div 
                layoutId="indicator"
                className="absolute -bottom-3 w-1.5 h-1.5 bg-emerald-700 rounded-full shadow-lg shadow-emerald-700/40"
              />
            )}
          </button>
        ))}
      </nav>
    </div>
  );
}
