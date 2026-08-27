import React, { useState } from 'react';
import { 
  Search, 
  ArrowRight, 
  MapPin, 
  Home, 
  Compass, 
  Layers, 
  Phone, 
  Mail, 
  Maximize2,
  Bed,
  Bath,
  Car,
  Ruler,
  CheckCircle2,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

// 📸 IMPORTS DE MANZANARES
import aptManzanares from './assets/casas/apartamento_manzanare.jpg';
import cama2 from './assets/casas/cama_2.jpg';
import camaPrincipal from './assets/casas/cama_principal.jpg';
import cocina from './assets/casas/cocina.jpg';
import sala1 from './assets/casas/sala_1.jpg';
import sala2 from './assets/casas/sala_2.jpg';
import sala3 from './assets/casas/sala_3.jpg';
import vista from './assets/casas/vista.jpg';

// 📸 IMPORTS DE LOS NARANJOS
import aptNaranjos from './assets/casas/apartamento_naranjos.jpg';
import cocinaNaranjos1 from './assets/casas/cocina_naranjos.jpg';
import cocinaNaranjos2 from './assets/casas/cocina2_naranjos.jpg';
import cocinaNaranjos3 from './assets/casas/cocina3_naranjos.jpg';
import habitacionNaranjos1 from './assets/casas/habitacion1_naranjos.jpg';
import habitacionNaranjos2 from './assets/casas/habitacion2_naranjos.jpg';
import patioNaranjos from './assets/casas/patio_naranjos.jpg';

// 📸 IMPORTS DE PRADOS DEL ESTE
import banoPrados from './assets/casas/bano_prados_este.jpeg';
import casaPrados1 from './assets/casas/casa_prados_este.jpeg';
import casaPrados2 from './assets/casas/casa2_prados_este.jpeg';
import cocinaPrados1 from './assets/casas/cocina_prados_este.jpeg';
import cocinaPrados2 from './assets/casas/cocina2_prados_este.jpeg';
import escalerasPrados from './assets/casas/escaleras_prados_este.jpeg';
import habitacionPrados from './assets/casas/habitacion_prados_este.jpeg';
import salaPrados1 from './assets/casas/sala_prados_este.jpeg';
import salaPrados2 from './assets/casas/sala2_prados_este.jpeg';

// 🏔️ FOTO DE PORTADA EL ÁVILA
import avilaImg from './assets/casas/atardecer-en-el-avila.jpg';

// PORTAFOLIO DE CASAS EN CARACAS CON MÚLTIPLES FOTOS POR PROPIEDAD
const RESIDENCES = [
  {
    id: 1,
    title: "Apartamento con Vista Panorámica",
    category: "Apartamentos",
    location: "Manzanares, Caracas",
    price: "$ 180,000",
    images: [
      aptManzanares,
      sala1,
      sala2,
      sala3,
      cocina,
      camaPrincipal,
      cama2,
      vista
    ],
    specs: {
      area: "140 m²",
      bedrooms: "3 Habitaciones",
      bathrooms: "2 Baños",
      parking: "2 Estacionamientos",
      features: ["Vista Panorámica", "Cocina Remodelada", "Pozo de Agua", "Vigilancia 24/7"]
    }
  },
  {
    id: 2,
    title: "Apartamento Moderno Totalmente Remodelado",
    category: "Apartamentos",
    location: "Los Naranjos, Caracas",
    price: "$ 240,000",
    images: [
      aptNaranjos,
      cocinaNaranjos1,
      cocinaNaranjos2,
      cocinaNaranjos3,
      habitacionNaranjos1,
      habitacionNaranjos2,
      patioNaranjos
    ],
    specs: {
      area: "180 m²",
      bedrooms: "3 Habitaciones",
      bathrooms: "3 Baños",
      parking: "2 Estacionamientos",
      features: ["Totalmente Remodelado", "Cocina de Concepto Abierto", "Patio Privado", "Pozo de Agua"]
    }
  },
  {
    id: 3,
    title: "Espectacular Quinta Contemporánea con Jardín",
    category: "Casas de Lujo",
    location: "Prados del Este, Caracas",
    price: "$ 580,000",
    images: [
      casaPrados1,
      casaPrados2,
      salaPrados1,
      salaPrados2,
      cocinaPrados1,
      cocinaPrados2,
      habitacionPrados,
      banoPrados,
      escalerasPrados
    ],
    specs: {
      area: "480 m²",
      bedrooms: "4 Habitaciones",
      bathrooms: "4.5 Baños",
      parking: "3 Estacionamientos",
      features: ["Jardín Amplio", "Arquitectura de Diseño", "Tanque de Agua 10,000L", "Cerco Eléctrico"]
    }
  }
];

// COMPONENTE TARJETA DE PROPIEDAD CON CARRUSEL DE FOTOS INTERACTIVO
function PropertyCard({ res, onExpandImage }: { res: any, onExpandImage: (img: string) => void }) {
  const [imgIndex, setImgIndex] = useState(0);

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImgIndex((prev) => (prev === 0 ? res.images.length - 1 : prev - 1));
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImgIndex((prev) => (prev === res.images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="bg-[#0F1117] rounded-3xl overflow-hidden border border-white/10 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center hover:border-[#C8A97E]/40 transition-all shadow-2xl">
      
      {/* LADO IZQUIERDO: CARRUSEL DE IMÁGENES CON FLECHAS FLOTANTES */}
      <div className="lg:col-span-6 relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/5 group">
        
        {/* Foto Actual */}
        <img 
          src={res.images[imgIndex]} 
          alt={res.title} 
          className="w-full h-full object-cover transition-all duration-500 cursor-pointer"
          onClick={() => onExpandImage(res.images[imgIndex])}
        />

        {/* Flecha Izquierda (<) */}
        {res.images.length > 1 && (
          <button 
            onClick={prevImage}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/60 backdrop-blur-md text-white border border-white/20 flex items-center justify-center hover:bg-[#C8A97E] hover:text-[#0F1117] transition-all hover:scale-110 shadow-lg"
            aria-label="Foto Anterior"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        {/* Flecha Derecha (>) */}
        {res.images.length > 1 && (
          <button 
            onClick={nextImage}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/60 backdrop-blur-md text-white border border-white/20 flex items-center justify-center hover:bg-[#C8A97E] hover:text-[#0F1117] transition-all hover:scale-110 shadow-lg"
            aria-label="Siguiente Foto"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}

        {/* Contador de Fotos */}
        {res.images.length > 1 && (
          <div className="absolute bottom-3 left-3 z-20 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-white border border-white/10 tracking-widest">
            {imgIndex + 1} / {res.images.length}
          </div>
        )}

        {/* Botón Maximizar */}
        <button 
          onClick={() => onExpandImage(res.images[imgIndex])}
          className="absolute bottom-3 right-3 z-20 w-9 h-9 rounded-full bg-black/60 backdrop-blur-md text-white flex items-center justify-center border border-white/20 hover:scale-110 transition-all"
        >
          <Maximize2 className="w-4 h-4" />
        </button>
      </div>

      {/* LADO DERECHO: FICHA TÉCNICA DETALLADA */}
      <div className="lg:col-span-6 space-y-6">
        
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-[#C8A97E] font-semibold">
            <MapPin className="w-4 h-4" />
            <span>{res.location}</span>
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#F4F1EA]">{res.title}</h3>
        </div>

        {/* ESPECIFICACIONES */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 pb-2 border-y border-white/10">
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <Bed className="w-4 h-4 text-[#C8A97E]" />
            <span>{res.specs.bedrooms}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <Bath className="w-4 h-4 text-[#C8A97E]" />
            <span>{res.specs.bathrooms}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <Car className="w-4 h-4 text-[#C8A97E]" />
            <span>{res.specs.parking}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <Ruler className="w-4 h-4 text-[#C8A97E]" />
            <span>{res.specs.area}</span>
          </div>
        </div>

        {/* CARACTERÍSTICAS */}
        <div className="space-y-2">
          <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Detalles & Amenidades:</span>
          <div className="flex flex-wrap gap-2">
            {res.specs.features.map((feat: string, idx: number) => (
              <span key={idx} className="inline-flex items-center gap-1.5 text-xs bg-[#181B22] text-slate-200 px-3 py-1.5 rounded-full border border-white/5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#C8A97E]" />
                {feat}
              </span>
            ))}
          </div>
        </div>

        {/* PRECIO Y BOTÓN */}
        <div className="pt-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-400 block font-semibold uppercase tracking-wider">Precio de Venta</span>
            <span className="font-serif text-2xl sm:text-3xl font-bold text-[#C8A97E]">{res.price}</span>
          </div>

          <a 
            href="#contact" 
            className="bg-[#C8A97E] hover:bg-[#b8976d] text-[#0F1117] font-bold px-6 py-3 rounded-2xl text-xs uppercase tracking-wider transition-all flex items-center gap-2 shadow-lg"
          >
            Agendar Visita <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </div>
  );
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [searchLocation, setSearchLocation] = useState('');
  const [activeModalImg, setActiveModalImg] = useState<string | null>(null);

  const filteredResidences = RESIDENCES.filter(item => {
    const matchesCategory = selectedCategory === 'Todas' || item.category === selectedCategory;
    const matchesLocation = item.location.toLowerCase().includes(searchLocation.toLowerCase()) || 
                            item.title.toLowerCase().includes(searchLocation.toLowerCase());
    return matchesCategory && matchesLocation;
  });

  return (
    <div className="min-h-screen bg-[#0F1117] text-[#F4F1EA] font-sans antialiased selection:bg-[#C8A97E] selection:text-[#0F1117]">
      
      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-[#0F1117]/90 backdrop-blur-xl border-b border-white/10 px-6 lg:px-16 py-5 transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          <a href="#home" className="flex items-center gap-3 group">
            <span className="font-serif text-2xl lg:text-3xl font-bold tracking-tight text-[#F4F1EA]">
              STOREY
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-10 text-xs font-semibold uppercase tracking-widest text-slate-300">
            <a href="#home" className="hover:text-[#C8A97E] transition-colors">Inicio</a>
            <a href="#portfolio" className="hover:text-[#C8A97E] transition-colors">Propiedades</a>
            <a href="#philosophy" className="hover:text-[#C8A97E] transition-colors">Beneficios</a>
            <a href="#contact" className="hover:text-[#C8A97E] transition-colors">Contacto</a>
          </nav>

          <a 
            href="#contact" 
            className="px-5 py-2.5 rounded-full border border-[#C8A97E] text-[#C8A97E] hover:bg-[#C8A97E] hover:text-[#0F1117] transition-all text-xs font-semibold uppercase tracking-wider shadow-sm"
          >
            Agendar Visita
          </a>

        </div>
      </header>

      {/* HERO SECTION CON FOTO DE EL ÁVILA */}
      <section id="home" className="relative pt-12 pb-24 px-6 lg:px-16 max-w-7xl mx-auto min-h-[85vh] flex flex-col justify-between">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-auto">
          
          {/* LADO IZQUIERDO: TITULAR Y BUSCADOR */}
          <div className="lg:col-span-7 space-y-8">
            <h1 className="font-serif text-5xl sm:text-7xl lg:text-[76px] font-normal leading-[1.02] tracking-tight text-[#F4F1EA]">
              Encuentra el hogar <br />
              <span className="italic font-normal text-[#C8A97E]">de tus sueños en Caracas.</span>
            </h1>

            <p className="text-slate-400 text-base sm:text-lg max-w-xl font-light leading-relaxed">
              Explora las mejores casas, quintas y apartamentos de lujo disponibles en Caracas. Encuentra la propiedad ideal lista para habitar en las zonas más exclusivas.
            </p>

            {/* BUSCADOR DE CASAS */}
            <div className="bg-[#181B22] p-3 sm:p-4 rounded-3xl border border-white/10 shadow-2xl space-y-3 max-w-2xl">
              <div className="flex flex-col sm:flex-row items-center gap-3">
                <div className="flex items-center gap-3 bg-[#0F1117] px-4 py-3 rounded-2xl w-full border border-white/5">
                  <MapPin className="w-5 h-5 text-[#C8A97E] shrink-0" />
                  <input 
                    type="text" 
                    placeholder="Buscar por zona (ej: Altamira, Las Mercedes, Manzanares)..." 
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                    className="bg-transparent border-0 text-xs sm:text-sm text-[#F4F1EA] focus:outline-none w-full placeholder:text-slate-500"
                  />
                </div>

                <a 
                  href="#portfolio" 
                  className="w-full sm:w-auto bg-[#C8A97E] hover:bg-[#b8976d] text-[#0F1117] font-bold px-6 py-3.5 rounded-2xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shrink-0 shadow-lg"
                >
                  <Search className="w-4 h-4" />
                  <span>Buscar Hogar</span>
                </a>
              </div>
            </div>
          </div>

          {/* LADO DERECHO: FOTO DESTACADA DE EL ÁVILA */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl group cursor-pointer" onClick={() => setActiveModalImg(avilaImg)}>
              <img 
                src={avilaImg} 
                alt="Vista a El Ávila Caracas" 
                className="w-full aspect-[4/5] object-cover group-hover:scale-105 transition-all duration-700" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F1117] via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#C8A97E]">Inmuebles Exclusivos</span>
                  <h3 className="font-serif text-xl font-bold text-[#F4F1EA]">Las Mejores Vistas de Caracas</h3>
                  <p className="text-xs text-slate-300">Caracas, Venezuela</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/20">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* MÉTRICAS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-16 border-t border-white/10 mt-12">
          {[
            { num: "+120", label: "Propiedades Disponibles" },
            { num: "100%", label: "Inmuebles Verificados" },
            { num: "99%", label: "Clientes Satisfechos" },
            { num: "24/7", label: "Asesoría Inmobiliaria" }
          ].map((stat, i) => (
            <div key={i} className="space-y-1">
              <span className="font-serif text-3xl lg:text-4xl text-[#C8A97E] font-bold block">{stat.num}</span>
              <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">{stat.label}</span>
            </div>
          ))}
        </div>

      </section>

      {/* CATÁLOGO DE CASAS */}
      <section id="portfolio" className="py-24 px-6 lg:px-16 bg-[#181B22] border-t border-white/10">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#F4F1EA]">Propiedades Disponibles</h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {['Todas', 'Casas de Lujo', 'Apartamentos', 'Penthouses'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                    selectedCategory === cat 
                      ? 'bg-[#C8A97E] text-[#0F1117] font-bold shadow-md' 
                      : 'bg-[#0F1117] text-slate-300 hover:text-white border border-white/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* TARJETAS CON CARRUSEL DE IMÁGENES Y FICHA TÉCNICA */}
          <div className="space-y-10">
            {filteredResidences.map((res) => (
              <PropertyCard 
                key={res.id} 
                res={res} 
                onExpandImage={(img) => setActiveModalImg(img)} 
              />
            ))}
          </div>

        </div>
      </section>

      {/* BENEFICIOS */}
      <section id="philosophy" className="py-24 px-6 lg:px-16 max-w-7xl mx-auto space-y-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C8A97E]">¿Por qué elegirnos?</span>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#F4F1EA]">Tu Experiencia Inmobiliaria de Confianza</h2>
          <p className="text-slate-400 text-sm sm:text-base font-light leading-relaxed">
            Te acompañamos en cada paso del proceso de compra o alquiler de tu nueva propiedad en Caracas con total transparencia y seguridad legal.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Home, title: "Propiedades 100% Verificadas", desc: "Revisión legal y física exhaustiva de cada inmueble antes de su publicación." },
            { icon: Layers, title: "Asesoría Legal & Financiera", desc: "Acompañamiento personalizado para trámites de compraventa y contratos." },
            { icon: Compass, title: "Ubicaciones Exclusivas", desc: "Acceso a las mejores zonas residenciales de la ciudad con alta revalorización." }
          ].map((item, i) => (
            <div key={i} className="bg-[#181B22] p-8 rounded-3xl border border-white/10 space-y-4 hover:border-[#C8A97E]/40 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-[#0F1117] text-[#C8A97E] flex items-center justify-center border border-white/5">
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#F4F1EA]">{item.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contact" className="py-24 px-6 lg:px-16 bg-[#181B22] border-t border-white/10">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C8A97E]">Contacto</span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#F4F1EA]">¿Quieres visitar una propiedad?</h2>
            <p className="text-slate-400 text-xs sm:text-sm font-light leading-relaxed">
              Déjanos tus datos y un asesor inmobiliario se pondrá en contacto contigo de inmediato.
            </p>

            <div className="space-y-3 pt-4 text-xs text-slate-300">
              <div className="flex items-center gap-3"><Phone className="w-4 h-4 text-[#C8A97E]" /> +58 414-1144210</div>
              <div className="flex items-center gap-3"><Mail className="w-4 h-4 text-[#C8A97E]" /> contacto@storey.ve</div>
              <div className="flex items-center gap-3"><MapPin className="w-4 h-4 text-[#C8A97E]" /> Las Mercedes, Caracas</div>
            </div>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); alert("¡Solicitud enviada con éxito! Un asesor te contactará pronto."); }} className="lg:col-span-7 bg-[#0F1117] p-8 rounded-3xl border border-white/10 space-y-4">
            <h3 className="font-serif text-xl font-bold text-[#F4F1EA] mb-2">Solicitar Información de Propiedad</h3>
            
            <input 
              type="text" 
              placeholder="Nombre Completo" 
              required
              className="w-full bg-[#181B22] border border-white/10 rounded-2xl px-4 py-3 text-xs text-[#F4F1EA] focus:outline-none focus:border-[#C8A97E]"
            />
            
            <input 
              type="email" 
              placeholder="Correo Electrónico" 
              required
              className="w-full bg-[#181B22] border border-white/10 rounded-2xl px-4 py-3 text-xs text-[#F4F1EA] focus:outline-none focus:border-[#C8A97E]"
            />

            <select className="w-full bg-[#181B22] border border-white/10 rounded-2xl px-4 py-3 text-xs text-[#F4F1EA] focus:outline-none focus:border-[#C8A97E]">
              <option value="Casa">Quinta / Casa de Lujo</option>
              <option value="Penthouse">Penthouse</option>
              <option value="Apartamento">Apartamento</option>
            </select>

            <textarea 
              rows={3} 
              placeholder="¿Qué zona de Caracas te interesa o qué presupuesto buscas?"
              className="w-full bg-[#181B22] border border-white/10 rounded-2xl p-4 text-xs text-[#F4F1EA] focus:outline-none focus:border-[#C8A97E] resize-none"
            />

            <button 
              type="submit" 
              className="w-full bg-[#C8A97E] hover:bg-[#b8976d] text-[#0F1117] font-bold py-3.5 rounded-2xl text-xs uppercase tracking-wider transition-all shadow-lg"
            >
              Enviar Solicitud
            </button>
          </form>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 px-6 lg:px-16 border-t border-white/10 text-xs text-slate-500 text-center">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="font-serif text-lg font-bold text-[#F4F1EA]">STOREY</span>
          <p>© {new Date().getFullYear()} Storey Real Estate. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#C8A97E]">Privacidad</a>
            <a href="#" className="hover:text-[#C8A97E]">Términos</a>
          </div>
        </div>
      </footer>

      {/* MODAL AMPLIACIÓN DE FOTO */}
      {activeModalImg && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer" onClick={() => setActiveModalImg(null)}>
          <div className="relative max-w-5xl w-full">
            <img src={activeModalImg} alt="Vista Ampliada" className="w-full h-auto max-h-[85vh] object-contain rounded-2xl shadow-2xl" />
            <p className="text-center text-xs text-slate-400 mt-2">Haz clic en cualquier lugar para cerrar</p>
          </div>
        </div>
      )}

    </div>
  );
}

