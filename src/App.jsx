import React, { useState, useMemo } from 'react';
import { 
  ShoppingBag, Search, Menu, Home, Package, CreditCard, 
  ChevronRight, Star, Plus, Minus, X, CheckCircle, Truck, 
  Settings, Users, Activity, ArrowRight, ShieldCheck, Heart, 
  Smartphone, Monitor, PenTool
} from 'lucide-react';

// --- DADOS FALSOS (Simulando a Base de Dados PostgreSQL / Prisma via NestJS) ---
const MOCK_PRODUCTS = [
  { 
    id: 1, 
    name: "Chocadeira Automática Premium 100 Ovos com Controlo de Humidade", 
    category: "Incubadoras", 
    price: 850.00, 
    image: "https://placehold.co/600x600/ffffff/333333?text=Chocadeira+100", 
    rating: 4.8, 
    reviews: 124,
    stock: 12,
    specs: ["Bivolt (110V/220V)", "Controlo de Humidade PID", "Rolagem Automática Programável", "Garantia de 2 anos"] 
  },
  { 
    id: 2, 
    name: "Impressora 3D Industrial CoreXY Alta Velocidade", 
    category: "Equipamento 3D", 
    price: 3200.00, 
    image: "https://placehold.co/600x600/ffffff/333333?text=Impressora+3D", 
    rating: 4.9, 
    reviews: 56,
    stock: 5,
    specs: ["Área de impressão 300x300x400mm", "Suporta ABS, PETG, Nylon", "Aquecimento Rápido", "Extrusora Direct Drive"] 
  },
  { 
    id: 3, 
    name: "Mesa de Trabalho Reforçada em Aço Carbono - Tampo MDF", 
    category: "Mobiliário", 
    price: 450.00, 
    image: "https://placehold.co/600x600/ffffff/333333?text=Mesa+Aço", 
    rating: 4.5, 
    reviews: 89,
    stock: 20,
    specs: ["Estrutura em Aço Carbono", "Tampo em MDF 18mm", "Suporta até 250kg", "Pintura Eletrostática"] 
  },
  { 
    id: 4, 
    name: "Chocadeira Amadora 30 Ovos Termóstato Digital", 
    category: "Incubadoras", 
    price: 350.00, 
    image: "https://placehold.co/600x600/ffffff/333333?text=Chocadeira+30", 
    rating: 4.2, 
    reviews: 210,
    stock: 15,
    specs: ["110V", "Termóstato Digital", "Ideal para iniciantes"] 
  },
  { 
    id: 5, 
    name: "Filamento PETG 1KG - Vermelho Emy (#FF0000)", 
    category: "Equipamento 3D", 
    price: 120.00, 
    image: "https://placehold.co/600x600/ffffff/FF0000?text=Filamento+PETG", 
    rating: 4.7, 
    reviews: 342,
    stock: 50,
    specs: ["Cor: Vermelho #FF0000", "Diâmetro: 1.75mm", "Alta resistência mecânica"] 
  },
  { 
    id: 6, 
    name: "Estante Organizadora de Componentes Metálica 5 Prateleiras", 
    category: "Mobiliário", 
    price: 280.00, 
    image: "https://placehold.co/600x600/ffffff/333333?text=Estante", 
    rating: 4.6, 
    reviews: 45,
    stock: 8,
    specs: ["5 Prateleiras", "Metal Reforçado", "Acompanha caixas organizadoras"] 
  },
];

const CATEGORIES = ["Todas as Categorias", "Incubadoras", "Equipamento 3D", "Mobiliário"];

// --- COMPONENTE PRINCIPAL ---
export default function App() {
  const [currentRoute, setCurrentRoute] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const navigate = (route, product = null) => {
    setCurrentRoute(route);
    if (product) setSelectedProduct(product);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQty = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(0, item.qty + delta);
        return { ...item, qty: newQty };
      }
      return item;
    }).filter(item => item.qty > 0));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans flex flex-col">
      {/* CABEÇALHO REALISTA (Estilo E-commerce Clássico) */}
      <header className="bg-white w-full z-50">
        {/* Top bar */}
        <div className="bg-gray-100 text-gray-500 text-xs py-1.5 hidden md:block">
          <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
            <span>Atendimento: (11) 9999-9999 | Segunda a Sexta, 8h às 18h</span>
            <div className="flex gap-4">
              <button onClick={() => navigate('admin')} className="hover:text-gray-900">Área do Administrador</button>
              <button className="hover:text-gray-900">Acompanhar Encomenda</button>
            </div>
          </div>
        </div>

        {/* Main Header */}
        <div className="border-b border-gray-200 py-4">
          <div className="max-w-7xl mx-auto px-4 flex justify-between items-center gap-4 md:gap-8">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => navigate('home')}>
              <div className="flex flex-col">
                <span className="text-2xl font-extrabold tracking-tight text-gray-900 leading-none">
                  EMY<span className="text-[#FF0000]">SHOP</span>
                </span>
                <span className="text-[10px] text-gray-500 uppercase font-semibold tracking-widest">Equipamentos</span>
              </div>
            </div>
            
            {/* Search Bar (Realística) */}
            <div className="flex-grow hidden md:flex">
              <div className="flex w-full max-w-2xl mx-auto relative">
                <input 
                  type="text" 
                  placeholder="O que está a procurar hoje?" 
                  className="w-full border-2 border-gray-300 rounded-l-md pl-4 pr-10 py-2.5 focus:outline-none focus:border-[#FF0000] transition-colors text-sm"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button className="bg-[#FF0000] text-white px-6 rounded-r-md hover:bg-red-700 transition-colors flex items-center justify-center">
                  <Search className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center space-x-6 flex-shrink-0">
              <div className="hidden lg:flex items-center text-sm cursor-pointer hover:text-[#FF0000] transition">
                <Users className="w-6 h-6 mr-2 text-gray-400" />
                <div className="flex flex-col leading-tight">
                  <span className="text-gray-500 text-xs">Bem-vindo,</span>
                  <span className="font-semibold">Entrar ou Registar</span>
                </div>
              </div>

              <button 
                onClick={() => setIsCartOpen(true)} 
                className="flex items-center relative group"
              >
                <div className="relative">
                  <ShoppingBag className="w-7 h-7 text-gray-700 group-hover:text-[#FF0000] transition" />
                  {cartItemCount > 0 && (
                    <span className="absolute -top-1.5 -right-2 inline-flex items-center justify-center min-w-[20px] h-[20px] text-[10px] font-bold text-white bg-[#FF0000] rounded-full px-1.5">
                      {cartItemCount}
                    </span>
                  )}
                </div>
                <div className="hidden lg:flex flex-col ml-3 text-left leading-tight">
                  <span className="text-gray-500 text-xs">Cesto</span>
                  <span className="font-semibold text-sm">R$ {cartTotal.toFixed(2)}</span>
                </div>
              </button>

              <button className="md:hidden text-gray-700">
                <Menu className="w-7 h-7" />
              </button>
            </div>
          </div>
        </div>

        {/* Secondary Nav (Departamentos) */}
        <div className="bg-gray-900 text-white hidden md:block shadow-sm">
          <div className="max-w-7xl mx-auto px-4 flex items-center h-11 text-sm font-medium">
            <button className="flex items-center hover:bg-gray-800 px-3 py-1.5 rounded transition">
              <Menu className="w-4 h-4 mr-2" />
              Todos os Departamentos
            </button>
            <div className="h-5 w-px bg-gray-700 mx-4"></div>
            <nav className="flex space-x-6">
              <button onClick={() => navigate('catalog')} className="hover:text-red-400 transition">Incubadoras</button>
              <button onClick={() => navigate('catalog')} className="hover:text-red-400 transition">Equipamento 3D</button>
              <button onClick={() => navigate('catalog')} className="hover:text-red-400 transition">Mobiliário Industrial</button>
              <button className="text-red-400 font-semibold hover:text-red-300 transition">Ofertas do Dia</button>
            </nav>
          </div>
        </div>
      </header>

      {/* ROTEAMENTO DINÂMICO */}
      <main className="flex-grow flex flex-col relative w-full pb-16">
        {currentRoute === 'home' && <HomeView navigate={navigate} />}
        {currentRoute === 'catalog' && <CatalogView navigate={navigate} />}
        {currentRoute === 'product' && <ProductView product={selectedProduct} addToCart={addToCart} navigate={navigate} />}
        {currentRoute === 'checkout' && <CheckoutView cart={cart} total={cartTotal} navigate={navigate} />}
        {currentRoute === 'admin' && <AdminDashboardView />}
      </main>

      {/* RODAPÉ REALISTA */}
      <footer className="bg-gray-100 pt-12 pb-8 border-t border-gray-300 mt-auto">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8 text-sm">
          <div>
            <span className="text-2xl font-extrabold tracking-tight text-gray-900 mb-4 block">
              EMY<span className="text-[#FF0000]">SHOP</span>
            </span>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Especialistas em equipamentos de alto desempenho. A solução ideal para a sua produção e negócio com garantia de qualidade.
            </p>
            <div className="flex space-x-4">
              {/* Ícones sociais falsos */}
              <div className="w-8 h-8 rounded-full bg-gray-300 hover:bg-[#FF0000] hover:text-white transition cursor-pointer flex items-center justify-center">In</div>
              <div className="w-8 h-8 rounded-full bg-gray-300 hover:bg-[#FF0000] hover:text-white transition cursor-pointer flex items-center justify-center">Fb</div>
            </div>
          </div>
          <div>
            <h3 className="font-bold text-gray-900 mb-4 uppercase">Departamentos</h3>
            <ul className="space-y-2 text-gray-600">
              <li><button onClick={() => navigate('catalog')} className="hover:text-[#FF0000] hover:underline">Incubadoras Automáticas</button></li>
              <li><button onClick={() => navigate('catalog')} className="hover:text-[#FF0000] hover:underline">Impressoras e Filamentos 3D</button></li>
              <li><button onClick={() => navigate('catalog')} className="hover:text-[#FF0000] hover:underline">Mesas e Mobiliário</button></li>
              <li><button onClick={() => navigate('catalog')} className="hover:text-[#FF0000] hover:underline">Acessórios</button></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-gray-900 mb-4 uppercase">Atendimento</h3>
            <ul className="space-y-2 text-gray-600">
              <li><button className="hover:text-[#FF0000] hover:underline">Central de Apoio</button></li>
              <li><button className="hover:text-[#FF0000] hover:underline">Acompanhar Encomenda</button></li>
              <li><button className="hover:text-[#FF0000] hover:underline">Trocas e Devoluções</button></li>
              <li><button className="hover:text-[#FF0000] hover:underline">Termos de Garantia</button></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-gray-900 mb-4 uppercase">Formas de Pagamento</h3>
            <div className="grid grid-cols-3 gap-2 mb-4">
               <div className="h-8 bg-white border border-gray-300 rounded flex items-center justify-center text-[10px] font-bold text-gray-600">Pix</div>
               <div className="h-8 bg-white border border-gray-300 rounded flex items-center justify-center text-[10px] font-bold text-gray-600">Visa</div>
               <div className="h-8 bg-white border border-gray-300 rounded flex items-center justify-center text-[10px] font-bold text-gray-600">Master</div>
               <div className="h-8 bg-white border border-gray-300 rounded flex items-center justify-center text-[10px] font-bold text-gray-600">Boleto</div>
               <div className="h-8 bg-white border border-gray-300 rounded flex items-center justify-center text-[10px] font-bold text-[#009EE3]">M. Pago</div>
            </div>
            <div className="flex items-center text-green-600 font-semibold text-xs mt-4">
              <ShieldCheck className="w-4 h-4 mr-1" /> Site 100% Seguro
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 border-t border-gray-200 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>© 2026 EmyShop Equipamentos Lda. Todos os direitos reservados.</p>
          <p className="mt-2 md:mt-0">Desenvolvido com tecnologia Next.js & NestJS.</p>
        </div>
      </footer>

      {/* GAVETA DO CESTO (Overlay) */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <div className="fixed inset-0 bg-gray-900/60 transition-opacity" onClick={() => setIsCartOpen(false)}></div>
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-200">
            <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gray-50">
              <h2 className="text-lg font-bold text-gray-900 flex items-center">
                <ShoppingBag className="w-5 h-5 mr-2" /> Meu Cesto
              </h2>
              <button onClick={() => setIsCartOpen(false)} className="p-2 text-gray-400 hover:text-gray-900 hover:bg-gray-200 rounded-full transition">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex-grow overflow-y-auto p-4 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center text-gray-500 mt-20 flex flex-col items-center">
                  <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                    <ShoppingBag className="w-10 h-10 text-gray-300" />
                  </div>
                  <p className="text-base font-medium text-gray-700">O seu cesto está vazio.</p>
                  <button 
                    onClick={() => { setIsCartOpen(false); navigate('catalog'); }}
                    className="mt-6 border border-[#FF0000] text-[#FF0000] px-6 py-2 rounded font-semibold hover:bg-red-50 transition"
                  >
                    Continuar a comprar
                  </button>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="flex gap-4 p-3 bg-white border border-gray-200 rounded shadow-sm relative group">
                    <button 
                      onClick={() => updateQty(item.id, -item.qty)} 
                      className="absolute top-2 right-2 text-gray-300 hover:text-red-500 transition"
                      title="Remover item"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <div className="w-20 h-20 flex-shrink-0 bg-gray-100 rounded border border-gray-200 overflow-hidden">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-grow flex flex-col justify-between">
                      <div className="pr-6">
                        <h4 className="font-semibold text-sm text-gray-800 line-clamp-2">{item.name}</h4>
                        <p className="text-[#FF0000] font-bold mt-1 text-sm">R$ {item.price.toFixed(2)}</p>
                      </div>
                      <div className="flex items-center mt-2 w-24">
                        <div className="flex items-center w-full h-8 border border-gray-300 rounded bg-white">
                          <button onClick={() => updateQty(item.id, -1)} className="w-1/3 flex items-center justify-center text-gray-500 hover:bg-gray-100"><Minus className="w-3 h-3" /></button>
                          <span className="w-1/3 flex items-center justify-center text-sm font-semibold border-x border-gray-300">{item.qty}</span>
                          <button onClick={() => updateQty(item.id, 1)} className="w-1/3 flex items-center justify-center text-gray-500 hover:bg-gray-100"><Plus className="w-3 h-3" /></button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-4 border-t border-gray-200 bg-gray-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-gray-600 text-sm">
                    <span>Subtotal</span>
                    <span>R$ {cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-gray-900 text-lg pt-2 border-t border-gray-200">
                    <span>Total</span>
                    <span className="text-[#FF0000]">R$ {cartTotal.toFixed(2)}</span>
                  </div>
                  <p className="text-xs text-gray-500 text-right">em até 12x s/ juros no cartão</p>
                </div>
                <button 
                  onClick={() => { setIsCartOpen(false); navigate('checkout'); }}
                  className="w-full bg-[#FF0000] text-white py-3.5 rounded shadow hover:bg-red-700 transition flex items-center justify-center font-bold text-base"
                >
                  Finalizar Compra
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// --- VISTAS / PÁGINAS ---

function HomeView({ navigate }) {
  const featured = MOCK_PRODUCTS.slice(0, 4);
  const topRated = MOCK_PRODUCTS.slice(4, 8);

  return (
    <div className="flex flex-col w-full bg-white">
      {/* BANNER PRINCIPAL (Simulando um Slider real) */}
      <div className="w-full bg-gray-100 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden flex flex-col md:flex-row relative">
            <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center z-10">
              <span className="bg-[#FF0000] text-white text-[10px] font-bold uppercase px-2 py-1 rounded inline-block w-max mb-4">Lançamento Exclusivo</span>
              <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
                A Nova Geração de Incubadoras Emy
              </h1>
              <p className="text-gray-600 mb-6 font-medium">Controlo digital avançado de humidade e precisão térmica superior. Aumente a sua taxa de eclosão.</p>
              <div className="flex gap-4">
                <button onClick={() => navigate('catalog')} className="bg-[#FF0000] hover:bg-red-700 text-white px-6 py-3 rounded font-bold shadow transition">Ver Oferta</button>
              </div>
            </div>
            <div className="w-full md:w-1/2 bg-gray-50 flex items-center justify-center p-8 relative">
              <div className="w-64 h-64 md:w-80 md:h-80 bg-gray-200 rounded-full absolute mix-blend-multiply opacity-50 blur-3xl"></div>
              <img src="https://placehold.co/600x400/ffffff/333333?text=Incubadora+Premium" alt="Banner" className="z-10 object-contain max-h-80 drop-shadow-xl" />
            </div>
          </div>
        </div>
      </div>

      {/* BARRA DE VANTAGENS (Tipico E-commerce) */}
      <div className="border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center divide-x divide-gray-100">
            <div className="flex flex-col md:flex-row items-center justify-center p-2">
              <Truck className="w-8 h-8 text-[#FF0000] mb-2 md:mb-0 md:mr-3" />
              <div className="text-left">
                <h4 className="font-bold text-gray-900 text-sm">Entrega Rápida</h4>
                <p className="text-xs text-gray-500">Para todo o país</p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-center justify-center p-2">
              <CreditCard className="w-8 h-8 text-[#FF0000] mb-2 md:mb-0 md:mr-3" />
              <div className="text-left">
                <h4 className="font-bold text-gray-900 text-sm">Até 12x S/ Juros</h4>
                <p className="text-xs text-gray-500">No cartão de crédito</p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-center justify-center p-2">
              <ShieldCheck className="w-8 h-8 text-[#FF0000] mb-2 md:mb-0 md:mr-3" />
              <div className="text-left">
                <h4 className="font-bold text-gray-900 text-sm">Compra Segura</h4>
                <p className="text-xs text-gray-500">Dados protegidos</p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-center justify-center p-2">
              <Activity className="w-8 h-8 text-[#FF0000] mb-2 md:mb-0 md:mr-3" />
              <div className="text-left">
                <h4 className="font-bold text-gray-900 text-sm">Garantia Emy</h4>
                <p className="text-xs text-gray-500">Suporte técnico oficial</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SEÇÃO PRODUTOS DESTAQUE */}
      <section className="py-12 bg-white max-w-7xl mx-auto px-4 w-full">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Produtos em Destaque</h2>
          <button onClick={() => navigate('catalog')} className="text-sm font-semibold text-blue-600 hover:text-blue-800 hover:underline">Ver todos os produtos</button>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {featured.map(product => (
            <ProductCard key={product.id} product={product} onClick={() => navigate('product', product)} />
          ))}
        </div>
      </section>

      {/* BANNERS SECUNDÁRIOS */}
      <section className="pb-12 max-w-7xl mx-auto px-4 w-full grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-900 rounded-lg overflow-hidden relative h-48 flex items-center px-8 cursor-pointer hover:shadow-lg transition">
          <div className="z-10 relative">
            <h3 className="text-white text-xl font-bold mb-2">Impressoras 3D</h3>
            <p className="text-gray-400 text-sm mb-4">A tecnologia que a sua indústria precisa.</p>
            <span className="text-[#FF0000] font-semibold text-sm group-hover:underline">Comprar Agora <ArrowRight className="inline w-4 h-4" /></span>
          </div>
          <div className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-[#FF0000]/20 to-transparent"></div>
        </div>
        <div className="bg-gray-100 border border-gray-200 rounded-lg overflow-hidden relative h-48 flex items-center px-8 cursor-pointer hover:shadow-lg transition">
          <div className="z-10 relative">
            <h3 className="text-gray-900 text-xl font-bold mb-2">Mobiliário Técnico</h3>
            <p className="text-gray-600 text-sm mb-4">Resistência e durabilidade para ambientes pesados.</p>
            <span className="text-blue-600 font-semibold text-sm hover:underline">Ver Linha Completa <ArrowRight className="inline w-4 h-4" /></span>
          </div>
        </div>
      </section>
    </div>
  );
}

function CatalogView({ navigate }) {
  const [activeCategory, setActiveCategory] = useState("Todas as Categorias");

  const filteredProducts = activeCategory === "Todas as Categorias" 
    ? MOCK_PRODUCTS 
    : MOCK_PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="bg-gray-50 flex-grow py-8">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row gap-8">
        
        {/* BARRA LATERAL (Filtros Realistas) */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white border border-gray-200 rounded-lg p-5">
            <h3 className="font-bold text-gray-900 mb-4 pb-2 border-b border-gray-200">Categorias</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              {CATEGORIES.map(cat => (
                <li key={cat}>
                  <button 
                    onClick={() => setActiveCategory(cat)}
                    className={`w-full text-left flex justify-between items-center py-1 hover:text-[#FF0000] transition ${activeCategory === cat ? 'font-bold text-[#FF0000]' : ''}`}
                  >
                    <span>{cat}</span>
                    {activeCategory === cat && <ChevronRight className="w-3 h-3" />}
                  </button>
                </li>
              ))}
            </ul>

            <h3 className="font-bold text-gray-900 mt-8 mb-4 pb-2 border-b border-gray-200">Preço</h3>
            <div className="flex items-center space-x-2 text-sm">
              <input type="number" placeholder="Min" className="w-full border border-gray-300 rounded px-2 py-1 focus:border-[#FF0000] outline-none" />
              <span className="text-gray-400">-</span>
              <input type="number" placeholder="Max" className="w-full border border-gray-300 rounded px-2 py-1 focus:border-[#FF0000] outline-none" />
              <button className="bg-gray-200 p-1.5 rounded hover:bg-gray-300"><ChevronRight className="w-4 h-4" /></button>
            </div>
            
            <h3 className="font-bold text-gray-900 mt-8 mb-4 pb-2 border-b border-gray-200">Disponibilidade</h3>
            <label className="flex items-center space-x-2 text-sm text-gray-600 cursor-pointer">
              <input type="checkbox" className="rounded text-[#FF0000] focus:ring-[#FF0000]" defaultChecked />
              <span>Em stock</span>
            </label>
          </div>
        </aside>

        {/* ÁREA PRINCIPAL DO CATÁLOGO */}
        <div className="flex-grow">
          {/* Header do Catálogo */}
          <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div>
              <h1 className="text-xl font-bold text-gray-900">{activeCategory}</h1>
              <p className="text-sm text-gray-500">{filteredProducts.length} produtos encontrados</p>
            </div>
            <div className="flex items-center text-sm">
              <span className="text-gray-500 mr-2">Ordenar por:</span>
              <select className="border border-gray-300 rounded px-3 py-1.5 focus:border-[#FF0000] outline-none bg-white font-medium text-gray-700 cursor-pointer">
                <option>Mais Relevantes</option>
                <option>Menor Preço</option>
                <option>Maior Preço</option>
                <option>Mais Vendidos</option>
              </select>
            </div>
          </div>

          {/* Grelha de Produtos */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} onClick={() => navigate('product', product)} />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="bg-white border border-gray-200 rounded-lg py-20 text-center flex flex-col items-center">
               <Package className="w-16 h-16 text-gray-300 mb-4" />
               <h3 className="text-lg font-bold text-gray-900">Nenhum produto encontrado.</h3>
               <p className="text-gray-500 mt-2">Tente ajustar os seus filtros de pesquisa.</p>
            </div>
          )}

          {/* Paginação Mock */}
          {filteredProducts.length > 0 && (
            <div className="flex justify-center mt-10">
              <div className="flex border border-gray-200 rounded bg-white overflow-hidden shadow-sm">
                <button className="px-4 py-2 border-r border-gray-200 hover:bg-gray-50 text-gray-400 cursor-not-allowed">Anterior</button>
                <button className="px-4 py-2 border-r border-gray-200 bg-gray-50 font-bold text-[#FF0000]">1</button>
                <button className="px-4 py-2 border-r border-gray-200 hover:bg-gray-50 text-gray-600">2</button>
                <button className="px-4 py-2 hover:bg-gray-50 text-blue-600">Próxima</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ProductView({ product, addToCart, navigate }) {
  const [zipCode, setZipCode] = useState("");

  if (!product) return <div className="p-20 text-center font-bold">Produto não encontrado.</div>;

  return (
    <div className="bg-white flex-grow pt-4 pb-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* Breadcrumb Clássico */}
        <nav className="flex items-center text-xs text-gray-500 mb-6">
          <button onClick={() => navigate('home')} className="hover:text-[#FF0000]">Página Inicial</button>
          <ChevronRight className="w-3 h-3 mx-1" />
          <button onClick={() => navigate('catalog')} className="hover:text-[#FF0000]">Departamentos</button>
          <ChevronRight className="w-3 h-3 mx-1" />
          <span className="font-semibold text-gray-700">{product.category}</span>
          <ChevronRight className="w-3 h-3 mx-1" />
          <span className="text-gray-400 truncate w-32">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Coluna Esquerda: Imagem */}
          <div className="lg:col-span-3">
            <div className="border border-gray-200 rounded-lg p-4 bg-white shadow-sm sticky top-24">
              {/* Fake Image Zoom Container */}
              <div className="aspect-square bg-gray-50 flex items-center justify-center rounded overflow-hidden">
                <img src={product.image} alt={product.name} className="w-full h-full object-contain mix-blend-multiply" />
              </div>
              <div className="flex gap-2 mt-4 overflow-x-auto pb-2">
                {[1,2,3].map(i => (
                  <button key={i} className={`w-20 h-20 border rounded flex-shrink-0 bg-gray-50 p-1 ${i === 1 ? 'border-[#FF0000]' : 'border-gray-200 hover:border-gray-300'}`}>
                     <img src={product.image} className="w-full h-full object-contain mix-blend-multiply" alt="thumb" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Coluna Direita: Informações e Compra (Estilo Buy Box) */}
          <div className="lg:col-span-2">
            <div className="pb-6 border-b border-gray-200">
              <span className="text-xs text-gray-500 font-bold uppercase bg-gray-100 px-2 py-1 rounded mb-3 inline-block">Ref: EMY-{product.id}</span>
              <h1 className="text-2xl font-bold text-gray-900 leading-tight mb-2">{product.name}</h1>
              
              <div className="flex items-center text-sm mb-4">
                <div className="flex text-yellow-400 mr-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-300'}`} />
                  ))}
                </div>
                <span className="text-blue-600 hover:underline cursor-pointer">{product.reviews} avaliações</span>
              </div>
            </div>

            {/* Bloco de Preço */}
            <div className="py-6 border-b border-gray-200">
              <div className="flex flex-col">
                <span className="text-gray-500 line-through text-sm">R$ {(product.price * 1.15).toFixed(2)}</span>
                <span className="text-4xl font-extrabold text-gray-900">
                  R$ {product.price.toFixed(2)}
                </span>
                <span className="text-sm text-green-600 mt-1 font-semibold flex items-center">
                  <CreditCard className="w-4 h-4 mr-1"/>
                  em até 12x de R$ {(product.price / 12).toFixed(2)} sem juros
                </span>
                <span className="text-xs text-gray-500 mt-1">Ver meios de pagamento</span>
              </div>
            </div>

            {/* Opções (Estoque e Cálculo de Frete) */}
            <div className="py-6 border-b border-gray-200 space-y-6">
              <div>
                <p className="text-sm font-semibold text-gray-900 mb-2">Disponibilidade:</p>
                {product.stock > 0 ? (
                  <span className="inline-flex items-center text-sm font-bold text-green-600 bg-green-50 px-2 py-1 rounded">
                    <CheckCircle className="w-4 h-4 mr-1" /> Em stock ({product.stock} disponíveis)
                  </span>
                ) : (
                  <span className="text-red-600 font-bold">Produto Esgotado</span>
                )}
              </div>

              {/* Mock de Cálculo de Frete */}
              <div className="bg-gray-50 p-4 rounded border border-gray-200">
                <p className="text-sm font-bold text-gray-900 flex items-center mb-2">
                  <Truck className="w-4 h-4 mr-2" /> Calcular frete e prazo
                </p>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Introduza o Código Postal" 
                    className="flex-grow border border-gray-300 rounded px-3 py-2 text-sm focus:border-[#FF0000] outline-none"
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value)}
                  />
                  <button className="bg-gray-200 text-gray-800 px-4 py-2 rounded text-sm font-semibold hover:bg-gray-300 transition">Calcular</button>
                </div>
              </div>
            </div>

            {/* Ação de Compra */}
            <div className="py-6 space-y-3">
              <button 
                onClick={() => addToCart(product)}
                disabled={product.stock === 0}
                className="w-full bg-[#FF0000] text-white py-4 rounded shadow hover:bg-red-700 transition flex items-center justify-center font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingBag className="w-5 h-5 mr-2" /> 
                {product.stock > 0 ? "Comprar" : "Indisponível"}
              </button>
              <button className="w-full bg-white border border-[#FF0000] text-[#FF0000] py-4 rounded hover:bg-red-50 transition flex items-center justify-center font-bold">
                 Adicionar ao Carrinho
              </button>
            </div>
            
            {/* Benefícios Extra */}
            <div className="flex items-center justify-center space-x-4 text-xs text-gray-500 bg-gray-50 py-3 rounded border border-gray-200">
              <span className="flex items-center"><ShieldCheck className="w-4 h-4 mr-1"/> Garantia Emy</span>
              <span className="w-px h-4 bg-gray-300"></span>
              <span className="flex items-center"><Truck className="w-4 h-4 mr-1"/> Devolução Grátis</span>
            </div>

          </div>
        </div>

        {/* Separador de Informações Longas */}
        <div className="mt-16 border border-gray-200 rounded-lg overflow-hidden">
          <div className="bg-gray-100 border-b border-gray-200 px-6 py-3">
            <h2 className="text-lg font-bold text-gray-900">Descrição e Especificações</h2>
          </div>
          <div className="p-6 text-gray-700 text-sm space-y-4">
            <p>O <strong>{product.name}</strong> é desenvolvido com materiais de alta resistência, projetado especificamente para ambientes de alta exigência. A escolha ideal para quem procura fiabilidade e durabilidade.</p>
            <h3 className="font-bold text-gray-900 mt-6 mb-2">Ficha Técnica:</h3>
            <ul className="list-disc list-inside pl-4 space-y-1">
              {product.specs.map((spec, i) => (
                <li key={i}>{spec}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function CheckoutView({ cart, total, navigate }) {
  const [status, setStatus] = useState('idle');

  const handlePayment = () => {
    setStatus('processing');
    setTimeout(() => {
      setStatus('success');
    }, 2500);
  };

  if (cart.length === 0 && status === 'idle') {
    return (
      <div className="flex-grow flex flex-col items-center justify-center py-20 bg-gray-50">
         <div className="bg-white p-10 rounded-lg border border-gray-200 shadow-sm text-center">
           <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
           <h2 className="text-2xl font-bold text-gray-900 mb-2">Checkout Indisponível</h2>
           <p className="text-gray-500 mb-6">O seu cesto não contém produtos no momento.</p>
           <button onClick={() => navigate('catalog')} className="bg-[#FF0000] text-white px-8 py-3 font-bold rounded hover:bg-red-700 transition">Voltar para a Loja</button>
         </div>
      </div>
    );
  }

  if (status === 'success') {
    return (
      <div className="flex-grow flex flex-col items-center justify-center py-16 bg-gray-50">
        <div className="bg-white p-10 rounded-lg border border-green-200 shadow-lg text-center max-w-lg w-full">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Compra Concluída com Sucesso!</h2>
          <p className="text-gray-600 text-sm mb-8">O pagamento foi aprovado pelo Mercado Pago. Irá receber o recibo e os detalhes de rastreio no seu e-mail.</p>
          <div className="bg-gray-50 p-4 rounded border border-gray-200 text-left mb-8 flex justify-between items-center">
            <div>
              <p className="text-xs font-bold text-gray-500 uppercase">Nº da Encomenda</p>
              <p className="text-lg font-bold text-gray-900 font-mono">EMY-{Math.floor(Math.random() * 90000) + 10000}</p>
            </div>
            <button className="text-sm text-blue-600 hover:underline font-medium">Ver Fatura</button>
          </div>
          <button 
            onClick={() => { window.location.reload() }}
            className="w-full bg-gray-900 text-white py-3 rounded font-bold hover:bg-gray-800 transition"
          >
            Voltar ao Início
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 flex-grow py-8 md:py-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Checkout Header Falso */}
        <div className="flex items-center justify-center mb-8 pb-8 border-b border-gray-200">
           <span className="text-xl font-extrabold text-gray-900">Finalizar a sua Compra Segura</span>
           <ShieldCheck className="w-5 h-5 text-green-600 ml-2" />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Formulários (Esquerda) */}
          <div className="lg:col-span-2 space-y-6">
            {/* Bloco Identificação */}
            <div className="bg-white p-6 border border-gray-200 rounded shadow-sm relative">
              <span className="absolute -left-3 top-6 w-6 h-6 bg-gray-900 text-white flex items-center justify-center rounded-full text-xs font-bold ring-4 ring-gray-50">1</span>
              <h2 className="text-lg font-bold text-gray-900 mb-4 pl-4 border-b border-gray-100 pb-3">Identificação</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Nome Completo</label>
                  <input type="text" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition" defaultValue="João Cliente da Silva" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">E-mail</label>
                  <input type="email" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition" defaultValue="joao@exemplo.com" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">NIF / CPF</label>
                  <input type="text" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition" defaultValue="123.456.789-00" />
                </div>
              </div>
            </div>

            {/* Bloco Entrega */}
            <div className="bg-white p-6 border border-gray-200 rounded shadow-sm relative">
              <span className="absolute -left-3 top-6 w-6 h-6 bg-gray-900 text-white flex items-center justify-center rounded-full text-xs font-bold ring-4 ring-gray-50">2</span>
              <h2 className="text-lg font-bold text-gray-900 mb-4 pl-4 border-b border-gray-100 pb-3">Endereço de Entrega</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Código Postal</label>
                  <input type="text" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-blue-500 outline-none transition" defaultValue="01001-000" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Morada / Endereço</label>
                  <input type="text" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-blue-500 outline-none transition" defaultValue="Praça da Sé" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Número</label>
                  <input type="text" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-blue-500 outline-none transition" defaultValue="123" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Complemento / Ref.</label>
                  <input type="text" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-blue-500 outline-none transition" />
                </div>
              </div>
            </div>
            
            {/* Bloco Pagamento Falso */}
            <div className="bg-white p-6 border border-gray-200 rounded shadow-sm relative opacity-60">
              <span className="absolute -left-3 top-6 w-6 h-6 bg-gray-400 text-white flex items-center justify-center rounded-full text-xs font-bold ring-4 ring-gray-50">3</span>
              <h2 className="text-lg font-bold text-gray-500 mb-2 pl-4">Pagamento Seguro (Mercado Pago)</h2>
              <p className="text-sm text-gray-400 pl-4">O fluxo de pagamento abrirá após a confirmação do pedido à direita.</p>
            </div>
          </div>

          {/* Resumo do Pedido (Direita) */}
          <div className="relative">
            <div className="bg-white border border-gray-200 rounded shadow-sm sticky top-24">
              <div className="p-4 bg-gray-50 border-b border-gray-200 rounded-t">
                <h2 className="text-base font-bold text-gray-900">Resumo da Encomenda</h2>
              </div>
              
              <div className="p-4">
                <div className="space-y-3 mb-6 max-h-60 overflow-y-auto pr-2">
                  {cart.map(item => (
                    <div key={item.id} className="flex justify-between items-start text-sm">
                      <div className="flex flex-col">
                        <span className="text-gray-800 font-medium line-clamp-1">{item.name}</span>
                        <span className="text-gray-500 text-xs">Qtd: {item.qty}</span>
                      </div>
                      <span className="font-bold text-gray-900 ml-4 whitespace-nowrap">R$ {(item.price * item.qty).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                
                <div className="border-t border-gray-200 pt-4 space-y-2 text-sm">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal de produtos</span>
                    <span>R$ {total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Custo de Entrega</span>
                    <span>R$ 45.00</span>
                  </div>
                  
                  <div className="flex justify-between items-center pt-4 mt-2 border-t border-gray-200">
                    <span className="text-lg font-bold text-gray-900">Total</span>
                    <span className="text-2xl font-extrabold text-[#FF0000]">R$ {(total + 45).toFixed(2)}</span>
                  </div>
                </div>

                <button 
                  onClick={handlePayment}
                  disabled={status === 'processing'}
                  className="w-full mt-6 bg-[#009EE3] text-white py-4 rounded font-bold shadow hover:bg-[#008ACA] transition flex items-center justify-center disabled:opacity-75 disabled:cursor-wait"
                >
                  {status === 'processing' ? (
                    <span className="flex items-center"><span className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"></span> A processar...</span>
                  ) : (
                    <>Continuar para Mercado Pago <ChevronRight className="w-5 h-5 ml-1" /></>
                  )}
                </button>
                <div className="mt-4 flex flex-col items-center text-xs text-gray-400">
                  <span className="flex items-center mb-1"><ShieldCheck className="w-4 h-4 mr-1 text-green-500" /> Proteção de Comprador Garantida</span>
                  <span>Ambiente criptografado.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AdminDashboardView() {
  return (
    <div className="flex-grow bg-gray-50 flex h-full min-h-[85vh]">
      {/* Sidebar Admin Clássica */}
      <div className="w-64 bg-gray-900 text-gray-300 hidden md:flex flex-col flex-shrink-0">
        <div className="p-5 bg-gray-950 border-b border-gray-800">
          <h2 className="text-white font-bold text-lg">Painel de Gestão</h2>
          <p className="text-xs text-gray-500 mt-1">EmyShop Backoffice</p>
        </div>
        <nav className="flex-grow py-4">
          <ul className="space-y-1">
            <li>
              <button className="w-full flex items-center px-6 py-3 text-white bg-[#FF0000]/10 border-l-4 border-[#FF0000] font-medium transition">
                <Package className="w-5 h-5 mr-3 text-[#FF0000]" /> Produtos
              </button>
            </li>
            <li>
              <button className="w-full flex items-center px-6 py-3 hover:text-white hover:bg-gray-800 border-l-4 border-transparent font-medium transition">
                <ShoppingCartIcon className="w-5 h-5 mr-3" /> Encomendas
              </button>
            </li>
            <li>
              <button className="w-full flex items-center px-6 py-3 hover:text-white hover:bg-gray-800 border-l-4 border-transparent font-medium transition">
                <Users className="w-5 h-5 mr-3" /> Clientes
              </button>
            </li>
            <li>
              <button className="w-full flex items-center px-6 py-3 hover:text-white hover:bg-gray-800 border-l-4 border-transparent font-medium transition">
                <Settings className="w-5 h-5 mr-3" /> Configurações
              </button>
            </li>
          </ul>
        </nav>
      </div>

      {/* Admin Content Area */}
      <div className="flex-grow flex flex-col overflow-hidden">
        {/* Topbar Admin */}
        <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6">
           <h1 className="text-xl font-bold text-gray-800">Gestão de Produtos</h1>
           <div className="flex items-center space-x-3">
             <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center font-bold text-sm text-gray-600">A</div>
             <span className="text-sm font-medium text-gray-700 hidden sm:block">Admin Emy</span>
           </div>
        </header>

        <div className="p-6 overflow-auto">
          {/* Ações */}
          <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
            <div className="relative w-full sm:w-72">
              <input type="text" placeholder="Procurar referência ou nome..." className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded text-sm focus:border-blue-500 outline-none" />
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
            </div>
            <button className="w-full sm:w-auto bg-blue-600 text-white px-4 py-2 rounded text-sm font-bold flex items-center justify-center hover:bg-blue-700 shadow-sm transition">
              <Plus className="w-4 h-4 mr-2" /> Adicionar Produto
            </button>
          </div>

          {/* Tabela de Dados Realística */}
          <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-gray-50 border-b border-gray-200 text-gray-600 font-semibold">
                <tr>
                  <th className="px-6 py-3">REF</th>
                  <th className="px-6 py-3">Produto</th>
                  <th className="px-6 py-3">Categoria</th>
                  <th className="px-6 py-3">Preço (R$)</th>
                  <th className="px-6 py-3 text-center">Stock</th>
                  <th className="px-6 py-3 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {MOCK_PRODUCTS.map(product => (
                  <tr key={product.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4 text-gray-500 font-mono">EMY-{product.id.toString().padStart(4, '0')}</td>
                    <td className="px-6 py-4 font-medium text-gray-900 max-w-xs truncate" title={product.name}>{product.name}</td>
                    <td className="px-6 py-4">
                      <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">{product.category}</span>
                    </td>
                    <td className="px-6 py-4 text-gray-900">{product.price.toFixed(2)}</td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-flex px-2 py-1 rounded-full text-xs font-bold ${product.stock > 10 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right space-x-3">
                      <button className="text-blue-600 hover:text-blue-800 font-medium">Editar</button>
                      <button className="text-red-600 hover:text-red-800 font-medium">Remover</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            {/* Table Footer */}
            <div className="bg-gray-50 border-t border-gray-200 px-6 py-3 flex justify-between items-center text-xs text-gray-500">
              <span>A mostrar {MOCK_PRODUCTS.length} resultados.</span>
              <div className="flex gap-1">
                 <button className="px-2 py-1 border border-gray-300 rounded bg-white text-gray-400 cursor-not-allowed">Ant</button>
                 <button className="px-2 py-1 border border-gray-300 rounded bg-white hover:bg-gray-100 text-gray-700">Seg</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- MICRO-COMPONENTES ---

function ProductCard({ product, onClick }) {
  return (
    <div 
      className="bg-white border border-gray-200 rounded hover:shadow-md cursor-pointer transition-shadow flex flex-col h-full group"
      onClick={onClick}
    >
      <div className="aspect-square bg-gray-50 p-4 relative overflow-hidden flex items-center justify-center border-b border-gray-100">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition duration-300" 
        />
        {/* Tag desconto/favorito simulada */}
        <button className="absolute top-2 right-2 text-gray-300 hover:text-[#FF0000] p-1 bg-white rounded-full shadow-sm" onClick={(e) => e.stopPropagation()}>
           <Heart className="w-4 h-4" />
        </button>
      </div>
      
      <div className="p-4 flex flex-col flex-grow">
        <span className="text-xs text-gray-400 mb-1 uppercase font-semibold">{product.category}</span>
        <h3 className="font-medium text-sm text-gray-800 line-clamp-2 mb-2 leading-snug group-hover:text-blue-600 transition-colors h-10">
          {product.name}
        </h3>
        
        <div className="flex items-center mb-2">
           <Star className="w-3 h-3 text-yellow-400 fill-current" />
           <span className="text-xs text-gray-500 ml-1 font-medium">{product.rating}</span>
        </div>

        <div className="mt-auto pt-2">
          <p className="text-xs text-gray-400 line-through">R$ {(product.price * 1.1).toFixed(2)}</p>
          <p className="font-bold text-xl text-gray-900">
            R$ {product.price.toFixed(2)}
          </p>
          <p className="text-[10px] text-green-600 font-semibold mb-3">em 12x s/ juros</p>
          
          <button className="w-full bg-white border border-[#FF0000] text-[#FF0000] font-semibold py-1.5 rounded text-sm hover:bg-[#FF0000] hover:text-white transition-colors">
            Ver detalhes
          </button>
        </div>
      </div>
    </div>
  );
}

// Icon fallbacks (Shopping Cart para o Admin)
const ShoppingCartIcon = (props) => <svg {...props} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>;