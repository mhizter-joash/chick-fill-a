/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  MapPin, 
  ChevronRight, 
  Heart, 
  Star, 
  Info, 
  Plus, 
  Minus, 
  X, 
  Menu as MenuIcon, 
  Phone, 
  Clock,
  ArrowRight,
  CheckCircle2,
  Gift
} from 'lucide-react';

// --- Types ---

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  calories: number;
  image: string;
  category: string;
  tags: string[];
}

interface CartItem extends MenuItem {
  quantity: number;
}

// --- Data ---

const MENU_ITEMS: MenuItem[] = [
  {
    id: 'c1',
    name: 'Chick-fil-A® Chicken Sandwich',
    description: 'A boneless breast of chicken seasoned to perfection, freshly breaded, pressure cooked in 100% refined peanut oil and served on a toasted, buttered bun with dill pickle chips.',
    price: 8500,
    calories: 440,
    image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&q=80&w=800',
    category: 'Entrées',
    tags: ['Popular', 'Classic'],
  },
  {
    id: 'c2',
    name: 'Spicy Chicken Sandwich',
    description: 'A boneless breast of chicken seasoned with a spicy blend of peppers, freshly breaded, pressure cooked and served with dill pickle chips.',
    price: 9500,
    calories: 450,
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=800',
    category: 'Entrées',
    tags: ['Spicy', 'Popular'],
  },
  {
    id: 'n1',
    name: 'Chick-fil-A® Nuggets (8-ct)',
    description: 'Bite-sized pieces of boneless chicken breast, seasoned to perfection, freshly breaded and pressure cooked.',
    price: 9000,
    calories: 250,
    image: 'https://images.unsplash.com/photo-1562948010-683cf4c39c6a?auto=format&fit=crop&q=80&w=800',
    category: 'Entrées',
    tags: ['Kids Fav', 'Popular'],
  },
  {
    id: 'f1',
    name: 'Chick-fil-A Waffle Potato Fries®',
    description: 'Waffle-cut potatoes cooked in canola oil until crispy outside and tender inside. Sprinkled with Sea Salt.',
    price: 4000,
    calories: 420,
    image: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&q=80&w=800',
    category: 'Sides',
    tags: ['Vegetarian', 'Popular'],
  },
  {
    id: 's1',
    name: 'Market Salad',
    description: 'Mixed greens, topped with crumbled blue cheese and a mix of red and green apples, strawberries and blueberries.',
    price: 15000,
    calories: 540,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800',
    category: 'Salads',
    tags: ['Healthy', 'Gluten-Friendly'],
  },
  {
    id: 'd1',
    name: 'Hand-Spun Milkshake',
    description: 'Rich and creamy milkshake, hand-spun the old-fashioned way. Topped with whipped cream and a cherry.',
    price: 7500,
    calories: 520,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=800',
    category: 'Treats',
    tags: ['Popular', 'Vegetarian'],
  },
];

const CATEGORIES = ['All', 'Entrées', 'Salads', 'Sides', 'Treats', 'Beverages', 'Breakfast'];

// --- Components ---

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [showLoyaltyPopup, setShowLoyaltyPopup] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Scroll logic for sticky header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      // Exit-intent or scroll-triggered popup (after 50% scroll)
      const scrollPercentage = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
      if (scrollPercentage > 50 && !sessionStorage.getItem('loyaltyShown')) {
        setShowLoyaltyPopup(true);
        sessionStorage.setItem('loyaltyShown', 'true');
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    // Trigger small animation feedback could go here
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(i => {
      if (i.id === id) {
        const newQty = Math.max(1, i.quantity + delta);
        return { ...i, quantity: newQty };
      }
      return i;
    }));
  };

  const cartTotal = useMemo(() => 
    cart.reduce((acc, item) => acc + (item.price * item.quantity), 0), 
  [cart]);

  const filteredItems = useMemo(() => 
    activeCategory === 'All' 
      ? MENU_ITEMS 
      : MENU_ITEMS.filter(item => item.category === activeCategory),
  [activeCategory]);

  return (
    <div className="min-h-screen bg-white font-sans overflow-x-hidden">
      
      {/* --- Sticky Navigation --- */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-2 border-b border-gray-100' : 'bg-transparent py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <a href="#" className="flex-shrink-0">
              <span className={`text-2xl font-black tracking-tighter transition-colors ${
                isScrolled ? 'text-cfa-red' : 'text-cfa-red'
              } md:text-3xl`}>
                Chick-fil-A
              </span>
            </a>
            <div className="hidden md:flex space-x-6 text-sm font-semibold text-gray-700">
              <a href="#menu" className="hover:text-cfa-red transition-colors">Menu</a>
              <a href="#rewards" className="hover:text-cfa-red transition-colors">Rewards</a>
              <a href="#catering" className="hover:text-cfa-red transition-colors">Catering</a>
              <a href="#locations" className="hover:text-cfa-red transition-colors">Locations</a>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="hidden lg:flex items-center text-sm font-medium text-gray-600 hover:text-cfa-red transition-colors">
              <MapPin className="w-4 h-4 mr-2" />
              Find a Store
            </button>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
            >
              <ShoppingBag className="w-5 h-5 text-gray-800" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-cfa-red text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cart.reduce((a, b) => a + b.quantity, 0)}
                </span>
              )}
            </button>
            <button className="md:hidden">
              <MenuIcon className="w-6 h-6 text-gray-800" />
            </button>
          </div>
        </div>
      </nav>

      {/* --- Hero Section --- */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=2000" 
            alt="Delicious Chick-fil-A food" 
            className="w-full h-full object-cover brightness-[0.7]"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 w-full text-white">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-[1.1]">
              Order Delicious Chicken Sandwiches & More
            </h1>
            <p className="text-lg md:text-xl mb-8 text-gray-100 font-medium">
              Made fresh with care, starting with high-quality ingredients and a simple goal: to serve great food for the best customers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#menu" 
                className="bg-cfa-red hover:bg-cfa-red-dark text-white font-bold py-4 px-8 rounded-full flex items-center justify-center text-lg transition-all transform hover:scale-105 shadow-xl"
              >
                Order Now
                <ChevronRight className="ml-2 w-5 h-5" />
              </a>
              <div className="flex bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-2 py-2 items-center">
                <MapPin className="w-5 h-5 ml-4 text-cfa-red" />
                <input 
                  type="text" 
                  placeholder="Enter your location" 
                  className="bg-transparent border-none focus:ring-0 text-white placeholder-gray-300 px-4 w-full"
                />
              </div>
            </div>
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
            <span className="text-white/60 text-xs font-bold uppercase tracking-widest">Scroll</span>
            <div className="w-1 h-12 bg-white/20 rounded-full relative overflow-hidden">
                <motion.div 
                    animate={{ y: [0, 48, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-full h-4 bg-white rounded-full absolute top-0"
                />
            </div>
        </div>
      </section>

      {/* --- Floating Mobile Order Button --- */}
      <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-[90%] pointer-events-none">
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full pointer-events-auto bg-cfa-red text-white py-4 rounded-full font-black text-lg shadow-2xl flex items-center justify-center gap-2"
        >
          <ShoppingBag className="w-5 h-5" />
          Order for Pickup
        </motion.button>
      </div>

      {/* --- Featured Menu --- */}
      <section id="menu" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <span className="text-cfa-red font-bold uppercase tracking-wider text-sm mb-2 block">Menu Classics</span>
              <h2 className="text-4xl md:text-5xl font-black text-gray-900">Mouth-Watering Favorites</h2>
            </div>
            
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                    activeCategory === cat 
                      ? 'bg-cfa-red text-white shadow-lg' 
                      : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  key={item.id}
                  className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all group flex flex-col h-full border border-gray-100"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-4 left-4 flex gap-2">
                      {item.tags.map(tag => (
                        <span key={tag} className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                          tag === 'Popular' ? 'bg-orange-500 text-white' : 
                          tag === 'Spicy' ? 'bg-red-600 text-white' : 'bg-green-600 text-white'
                        }`}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold text-gray-900 group-hover:text-cfa-red transition-colors">{item.name}</h3>
                      <button className="text-gray-300 hover:text-cfa-red transition-colors">
                        <Heart className="w-5 h-5" />
                      </button>
                    </div>
                    <p className="text-gray-500 text-sm mb-4 line-clamp-2">
                      {item.description}
                    </p>
                    <div className="flex items-center text-xs text-gray-400 font-bold mb-6 gap-3">
                      <span>{item.calories} CAL</span>
                      <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                      <span className="flex items-center gap-1 text-orange-500">
                        <Star className="w-3 h-3 fill-current" /> 4.9
                      </span>
                    </div>
                    <div className="mt-auto flex items-center justify-between">
                      <span className="text-2xl font-black text-gray-900">₦{item.price.toLocaleString()}</span>
                      <button 
                        onClick={() => addToCart(item)}
                        className="bg-gray-100 hover:bg-cfa-red hover:text-white text-gray-900 p-3 rounded-2xl transition-all flex items-center justify-center"
                      >
                        <Plus className="w-6 h-6" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* --- Why Chick-fil-A / Trust Section --- */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -top-12 -left-12 w-48 h-48 bg-cfa-red/5 rounded-full z-0 blur-3xl"></div>
              <img 
                src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=1000" 
                alt="Southern Hospitality" 
                className="rounded-[3rem] shadow-2xl relative z-10 w-full object-cover aspect-[4/5]"
              />
              <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-3xl shadow-xl z-20 max-w-[280px]">
                <p className="italic text-gray-600 font-medium mb-4 text-lg">"Making food that matters with a smile on our face is always our goal."</p>
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-cfa-red flex items-center justify-center text-white font-bold">SM</div>
                    <div>
                        <p className="font-bold text-sm">S. Truett Cathy</p>
                        <p className="text-xs text-gray-400 uppercase font-black">Founder</p>
                    </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-12">
              <div>
                <span className="text-cfa-red font-bold uppercase tracking-wider text-sm mb-4 block">Our Values</span>
                <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">Service with Heart & Quality Ingredients.</h2>
                <p className="text-gray-600 leading-relaxed text-lg italic">
                    "My Pleasure" isn't just a phrase, it’s a commitment to going above and beyond.
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="flex gap-4">
                    <div className="bg-red-50 p-3 rounded-2xl h-fit">
                        <CheckCircle2 className="w-6 h-6 text-cfa-red" />
                    </div>
                    <div>
                        <h4 className="font-bold text-lg mb-1">100% Whole Breast</h4>
                        <p className="text-sm text-gray-500">Real, whole chicken breast, never chopped or formed.</p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="bg-red-50 p-3 rounded-2xl h-fit">
                        <Clock className="w-6 h-6 text-cfa-red" />
                    </div>
                    <div>
                        <h4 className="font-bold text-lg mb-1">Closed on Sundays</h4>
                        <p className="text-sm text-gray-500">Our team takes a day of rest to focus on family and community.</p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="bg-red-50 p-3 rounded-2xl h-fit">
                        <Heart className="w-6 h-6 text-cfa-red" />
                    </div>
                    <div>
                        <h4 className="font-bold text-lg mb-1">Local Ownership</h4>
                        <p className="text-sm text-gray-500">Operated by members of your own community.</p>
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="bg-red-50 p-3 rounded-2xl h-fit">
                        <Star className="w-6 h-6 text-cfa-red" />
                    </div>
                    <div>
                        <h4 className="font-bold text-lg mb-1">Service First</h4>
                        <p className="text-sm text-gray-500">Exceptional Southern hospitality is at our core.</p>
                    </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Chick-fil-A One Rewards --- */}
      <section id="rewards" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-cfa-red"></div>
            <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 opacity-20 -skew-x-12 translate-x-1/2"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <div className="bg-white rounded-[3rem] p-8 md:p-16 shadow-2xl overflow-hidden flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 space-y-8">
              <div className="inline-flex items-center gap-2 bg-red-50 text-cfa-red px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest">
                <Gift className="w-4 h-4" />
                Chick-fil-A One®
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 leading-[1.1]">
                Earn points for every satisfying bite.
              </h2>
              <p className="text-gray-600 text-lg">
                Join our loyalty program to earn rewards, enjoy a birthday gift, and order your favorites with ease.
              </p>
              
              <ul className="space-y-4">
                {[
                  'Earn points on every qualifying purchase',
                  'Redeem points for your choice of available rewards',
                  'Receive a birthday surprise',
                  'Rank up for more exclusive benefits'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                    <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                        <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="pt-4 flex flex-col sm:flex-row gap-4">
                <button className="bg-cfa-red text-white font-bold py-4 px-10 rounded-full hover:bg-cfa-red-dark transition-all shadow-lg hover:shadow-xl">
                    Join Today
                </button>
                <button className="border-2 border-gray-100 hover:border-cfa-red text-gray-800 font-bold py-4 px-10 rounded-full transition-all">
                    Sign In
                </button>
              </div>
            </div>
            
            <div className="flex-1 relative w-full max-w-sm lg:max-w-md">
                <div className="bg-gray-50 p-6 rounded-[2rem] border border-gray-100 shadow-inner relative">
                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <p className="text-xs text-gray-400 font-black uppercase mb-1">Total Points</p>
                            <p className="text-3xl font-black text-gray-900">2,450</p>
                        </div>
                        <div className="bg-white p-3 rounded-2xl shadow-sm text-cfa-red">
                            <Star className="w-8 h-8 fill-current" />
                        </div>
                    </div>
                    
                    <div className="space-y-6">
                        <div>
                            <div className="flex justify-between items-end mb-2">
                                <p className="text-sm font-bold text-gray-700">Silver Member Progress</p>
                                <p className="text-xs text-gray-400 font-black">75%</p>
                            </div>
                            <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                                <motion.div 
                                    initial={{ width: 0 }}
                                    whileInView={{ width: '75%' }}
                                    className="h-full bg-cfa-red"
                                />
                            </div>
                        </div>
                        
                        <div className="bg-white p-4 rounded-2xl border border-gray-100 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center text-orange-600">
                                    <ShoppingBag className="w-6 h-6" />
                                </div>
                                <p className="font-bold text-sm">Free Waffle Fries</p>
                            </div>
                            <span className="text-xs font-black text-cfa-red uppercase">Redeem</span>
                        </div>
                    </div>
                </div>
                
                {/* Decorative Elements */}
                <div className="absolute -top-6 -right-6 w-12 h-12 bg-orange-400 rounded-full blur-xl opacity-30 animate-pulse"></div>
                <div className="absolute -bottom-6 -left-6 w-20 h-20 bg-cfa-red rounded-full blur-2xl opacity-20"></div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Store Locator Section --- */}
      <section id="locations" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
            <span className="text-cfa-red font-bold uppercase tracking-wider text-sm mb-4 block">Visit Us</span>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-8 font-sans">Find a Chick-fil-A Near You</h2>
            
            <div className="max-w-3xl mx-auto mb-16 relative">
                <input 
                    type="text" 
                    placeholder="Enter city, state or zip code" 
                    className="w-full py-6 px-10 rounded-full bg-gray-50 border border-gray-200 text-lg shadow-inner focus:ring-2 focus:ring-cfa-red focus:border-transparent outline-none transition-all"
                />
                <button className="absolute right-3 top-1/2 -translate-y-1/2 bg-cfa-red text-white p-4 rounded-full hover:bg-cfa-red-dark transition-colors shadow-lg">
                    <ArrowRight className="w-6 h-6" />
                </button>
            </div>
            
            <div className="h-96 rounded-[3rem] bg-gray-100 overflow-hidden relative border border-gray-100 mb-12 shadow-sm">
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center opacity-40">
                        <MapPin className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                        <p className="font-bold text-gray-400">Interactive Map View</p>
                    </div>
                </div>
                {/* Mock Markers */}
                <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    className="absolute top-1/3 left-1/4"
                >
                    <div className="bg-white px-4 py-2 rounded-full shadow-lg border border-red-100 flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-cfa-red" />
                        <span className="text-xs font-bold">Downtown CFA</span>
                    </div>
                </motion.div>
                <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: 0.1 }}
                    className="absolute top-1/2 right-1/3"
                >
                    <div className="bg-white px-4 py-2 rounded-full shadow-lg border border-red-100 flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-cfa-red" />
                        <span className="text-xs font-bold">University CFA</span>
                    </div>
                </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="p-6 rounded-3xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all border border-transparent hover:border-gray-100 text-left cursor-pointer group">
                    <h4 className="font-bold text-xl mb-2 group-hover:text-cfa-red transition-colors">Order for Pickup</h4>
                    <p className="text-gray-500 text-sm mb-4">Select a restaurant and your items will be waiting for you.</p>
                    <span className="text-cfa-red text-sm font-bold flex items-center gap-1 group-hover:gap-2 transition-all">Start Order <ChevronRight className="w-4 h-4" /></span>
                </div>
                <div className="p-6 rounded-3xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all border border-transparent hover:border-gray-100 text-left cursor-pointer group">
                    <h4 className="font-bold text-xl mb-2 group-hover:text-cfa-red transition-colors">DoorDash Delivery</h4>
                    <p className="text-gray-500 text-sm mb-4">Get your favorites delivered right to your doorstep.</p>
                    <span className="text-cfa-red text-sm font-bold flex items-center gap-1 group-hover:gap-2 transition-all">Order Delivery <ChevronRight className="w-4 h-4" /></span>
                </div>
                <div className="p-6 rounded-3xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all border border-transparent hover:border-gray-100 text-left cursor-pointer group">
                    <h4 className="font-bold text-xl mb-2 group-hover:text-cfa-red transition-colors">Curbside Pickup</h4>
                    <p className="text-gray-500 text-sm mb-4">Pull into a designated spot and we'll bring it out.</p>
                    <span className="text-cfa-red text-sm font-bold flex items-center gap-1 group-hover:gap-2 transition-all">Select Store <ChevronRight className="w-4 h-4" /></span>
                </div>
            </div>
        </div>
      </section>

      {/* --- Catering Section --- */}
      <section id="catering" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="flex flex-col lg:flex-row items-center gap-16">
                <div className="flex-1 order-2 lg:order-1">
                    <span className="text-cfa-red font-bold uppercase tracking-wider text-sm mb-4 block">Feed the Crowd</span>
                    <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-8 leading-tight">Host Your Best Event Ever.</h2>
                    <p className="text-gray-600 text-lg mb-10 leading-relaxed">
                        From corporate luncheons to family reunions, our catering trays and bundles are designed to make hosting easy and delicious.
                    </p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <h4 className="font-bold mb-2">Chilled Trays</h4>
                            <p className="text-xs text-gray-500">Perfect for snacks and appetizers.</p>
                        </div>
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <h4 className="font-bold mb-2">Hot Trays</h4>
                            <p className="text-xs text-gray-500">Our signature nuggets and strips.</p>
                        </div>
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <h4 className="font-bold mb-2">Boxed Meals</h4>
                            <p className="text-xs text-gray-500">Individual lunches made simple.</p>
                        </div>
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <h4 className="font-bold mb-2">Gallon Beverages</h4>
                            <p className="text-xs text-gray-500">Our famous tea and lemonade.</p>
                        </div>
                    </div>
                    
                    <button className="w-full sm:w-auto bg-gray-900 text-white font-bold py-5 px-12 rounded-full hover:bg-gray-800 transition-all shadow-lg flex items-center justify-center gap-3">
                        Browse Catering Menu
                        <ArrowRight className="w-5 h-5" />
                    </button>
                </div>
                
                <div className="flex-1 order-1 lg:order-2 grid grid-cols-2 gap-4">
                    <div className="space-y-4 pt-12">
                        <img src="https://images.unsplash.com/photo-1541510912111-8db34b85d397?auto=format&fit=crop&q=80&w=400" className="rounded-3xl shadow-lg w-full h-64 object-cover" alt="Catering" />
                        <img src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=400" className="rounded-3xl shadow-lg w-full h-48 object-cover" alt="Catering" />
                    </div>
                    <div className="space-y-4">
                        <img src="https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&q=80&w=400" className="rounded-3xl shadow-lg w-full h-48 object-cover" alt="Catering" />
                        <img src="https://images.unsplash.com/photo-1610614819513-58e34989848b?auto=format&fit=crop&q=80&w=400" className="rounded-3xl shadow-lg w-full h-64 object-cover" alt="Catering" />
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* --- Testimonials --- */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row gap-8">
                {[
                    { name: "Sarah J.", role: "Busy Mom", text: "Chick-fil-A is a lifesaver. The app makes ordering so fast, and the staff is always so incredibly polite!" },
                    { name: "Mark D.", role: "Local Business Owner", text: "We use their catering for all our office lunches. On time, hot, and everyone loves it every single time." },
                    { name: "Jenny T.", role: "Student", text: "The rewards program is actually worth it. I get free waffle fries all the time! Best spicy sandwich ever." }
                ].map((item, i) => (
                    <div key={i} className="flex-1 bg-gray-50 p-10 rounded-[2.5rem] relative">
                        <div className="absolute top-8 right-8 opacity-10">
                            <span className="text-8xl font-serif">“</span>
                        </div>
                        <div className="flex gap-1 mb-6">
                            {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-orange-500 fill-current" />)}
                        </div>
                        <p className="text-gray-700 text-lg mb-8 leading-relaxed font-medium italic">"{item.text}"</p>
                        <div>
                            <p className="font-bold">{item.name}</p>
                            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">{item.role}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="bg-gray-900 pt-24 pb-12 text-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div>
              <span className="text-2xl font-black tracking-tighter text-white mb-6 block">Chick-fil-A</span>
              <p className="text-gray-400 text-sm mb-8 leading-relaxed">
                Dedicated to serving our customers with fresh ingredients and exceptional hospitality. We’re more than just a restaurant; we’re a part of your community.
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-cfa-red transition-all cursor-pointer">
                    <Phone className="w-5 h-5" />
                </div>
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-cfa-red transition-all cursor-pointer">
                    <Info className="w-5 h-5" />
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-8">Navigation</h4>
              <ul className="space-y-4 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Menu</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Catering</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Locations</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Rewards</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Our Story</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-8">Support</h4>
              <ul className="space-y-4 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Contact Support</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Gift Cards</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Nutrition & Allergens</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Accessibility</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-8">Stay Connected</h4>
              <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                Download the Chick-fil-A app for a seamless ordering experience.
              </p>
              <div className="space-y-3">
                <div className="bg-white/10 p-3 rounded-xl flex items-center gap-3 cursor-pointer hover:bg-white/20 transition-all border border-white/5">
                    <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">A</div>
                    <div>
                        <p className="text-[10px] text-gray-500 font-bold uppercase leading-none">Download on the</p>
                        <p className="text-sm font-bold leading-none mt-1">App Store</p>
                    </div>
                </div>
                <div className="bg-white/10 p-3 rounded-xl flex items-center gap-3 cursor-pointer hover:bg-white/20 transition-all border border-white/5">
                    <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center font-bold text-green-500">S</div>
                    <div>
                        <p className="text-[10px] text-gray-500 font-bold uppercase leading-none">Get it on</p>
                        <p className="text-sm font-bold leading-none mt-1">Google Play</p>
                    </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-12 text-center">
            <p className="text-gray-500 text-sm mb-4">© 2026 Chick-fil-A, Inc. All rights reserved.</p>
            <p className="text-cfa-red font-black uppercase text-sm tracking-[0.2em]">Closed on Sundays</p>
          </div>
        </div>
      </footer>

      {/* --- Cart Drawer --- */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/60 z-[60] backdrop-blur-sm"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-black text-gray-900">Your Order</h2>
                    <p className="text-xs text-gray-400 font-bold uppercase">Ready for Pickup</p>
                </div>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="flex-grow overflow-y-auto p-6">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center">
                    <div className="bg-gray-100 p-8 rounded-full mb-6">
                        <ShoppingBag className="w-16 h-16 text-gray-300" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Your bag is empty</h3>
                    <p className="text-gray-500 mb-8 max-w-xs">Start adding some delicious Chick-fil-A favorites to your order!</p>
                    <button 
                      onClick={() => setIsCartOpen(false)}
                      className="bg-cfa-red text-white py-4 px-10 rounded-full font-bold shadow-lg"
                    >
                      Browse Menu
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {cart.map((item) => (
                      <div key={item.id} className="flex gap-4 group">
                        <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-sm flex-shrink-0">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-grow">
                          <div className="flex justify-between mb-1">
                            <h4 className="font-bold text-gray-900 group-hover:text-cfa-red transition-colors">{item.name}</h4>
                            <p className="font-bold">₦{(item.price * item.quantity).toLocaleString()}</p>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center bg-gray-100 rounded-full px-2 py-1">
                              <button 
                                onClick={() => updateQuantity(item.id, -1)}
                                className="p-1 hover:text-cfa-red transition-colors"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-8 text-center text-xs font-bold">{item.quantity}</span>
                              <button 
                                onClick={() => updateQuantity(item.id, 1)}
                                className="p-1 hover:text-cfa-red transition-colors"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <button 
                              onClick={() => removeFromCart(item.id)}
                              className="text-xs text-gray-400 font-bold hover:text-red-500"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              {cart.length > 0 && (
                <div className="p-6 bg-gray-50 border-t items-end text-lg">
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-gray-500 font-medium">Subtotal</span>
                    <span className="text-2xl font-black text-gray-900">₦{cartTotal.toLocaleString()}</span>
                  </div>
                  <button className="w-full bg-cfa-red text-white py-5 rounded-2xl font-black text-lg shadow-xl hover:bg-cfa-red-dark transition-all transform hover:scale-[1.02] flex items-center justify-center gap-3">
                    Checkout Now
                    <ArrowRight className="w-6 h-6" />
                  </button>
                  <p className="text-center text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-4">
                    Taxes and fees calculated at checkout
                  </p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* --- Loyalty Popup (Exit-Intent) --- */}
      <AnimatePresence>
        {showLoyaltyPopup && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               className="absolute inset-0 bg-gray-900/40 backdrop-blur-md"
               onClick={() => setShowLoyaltyPopup(false)}
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white rounded-[3rem] p-8 md:p-12 max-w-2xl w-full relative z-[110] shadow-2xl overflow-hidden"
            >
                <button 
                    onClick={() => setShowLoyaltyPopup(false)}
                    className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                    <X className="w-5 h-5" />
                </button>
                
                <div className="flex flex-col md:flex-row gap-8 items-center">
                    <div className="w-full md:w-1/3">
                        <div className="aspect-square bg-red-50 rounded-3xl flex items-center justify-center p-8">
                            <Gift className="w-full h-full text-cfa-red" />
                        </div>
                    </div>
                    <div className="w-full md:w-2/3">
                        <span className="text-cfa-red font-bold uppercase tracking-widest text-xs mb-2 block">Special Offer</span>
                        <h3 className="text-3xl font-black mb-4">Join Chick-fil-A One® & Get Rewarded</h3>
                        <p className="text-gray-600 mb-8 leading-relaxed">
                            Sign up today to start earning points toward free food and enjoy exclusive perks. It's our pleasure!
                        </p>
                        
                        <div className="space-y-4">
                            <input 
                                type="email" 
                                placeholder="Enter your email" 
                                className="w-full p-4 rounded-2xl bg-gray-50 border border-gray-100 outline-none focus:ring-2 focus:ring-cfa-red transition-all"
                            />
                            <button className="w-full bg-cfa-red text-white py-4 rounded-full font-black text-lg shadow-lg">
                                Sign Me Up
                            </button>
                            <p className="text-[10px] text-gray-400 text-center font-bold uppercase mt-2">
                                By signing up you agree to our terms and privacy policy.
                            </p>
                        </div>
                    </div>
                </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
