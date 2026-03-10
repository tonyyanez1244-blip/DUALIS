import React, { useState, useEffect } from 'react';

// 1. CONFIGURACIÓN DE PREGUNTAS
const SURVEY_QUESTIONS = [
  { id: 'frequency_out', question: '¿Con qué frecuencia consumes alimentos preparados fuera de casa?', type: 'dropdown', options: ['Diario', 'Varias veces por semana', 'Una vez por semana', 'Ocasionalmente', 'Casi nunca'] },
  { id: 'consumption_moment', question: '¿En qué momentos sueles consumir alimentos preparados?', type: 'multiple', options: ['Salidas con amigos', 'Reuniones familiares', 'Después de la escuela o trabajo', 'Eventos sociales', 'Fines de semana', 'Otro'] },
  { id: 'important_factor', question: 'Cuando eliges un alimento preparado, ¿qué factor es más importante para ti?', type: 'single', options: ['Sabor', 'Precio', 'Tamaño de la porción', 'Presentación', 'Originalidad del producto'] },
  { id: 'innovative_appeal', question: '¿Qué tan atractivo te resulta probar alimentos con propuestas innovadoras?', type: 'scale', min: 1, max: 5, labels: { 1: 'Nada atractivo', 5: 'Muy atractivo' } },
  { id: 'visual_importance', question: '¿Qué tan importante es la presentación visual de un alimento para ti?', type: 'scale', min: 1, max: 5, labels: { 1: 'Nada importante', 5: 'Muy importante' } },
  { id: 'innovative_features', question: '¿Qué características te llaman más la atención en un alimento innovador?', type: 'multiple', options: ['Combinación de sabores', 'Presentación diferente', 'Tamaño de la porción', 'Ingredientes poco comunes', 'Experiencia diferente al comerlo'] },
  { id: 'two_flavors_interest', question: '¿Qué tan interesante te parecería un alimento que combine dos sabores diferentes en una sola porción?', type: 'rating', max: 5 },
  { id: 'flavor_preference', question: '¿Qué tipo de sabores prefieres generalmente en alimentos preparados?', type: 'single', options: ['Clásicos', 'Intensos', 'Dulce-salado', 'Picantes', 'Mezclas diferentes'] },
  { id: 'price_range', question: '¿En qué rango de precio sueles comprar alimentos preparados?', type: 'dropdown', options: ['Menos de $80', '$80 – $120', '$120 – $160', '$160 – $200', 'Más de $200'] },
  { id: 'innovation_expectation', question: 'En una palabra o frase corta, ¿qué esperas de un alimento innovador?', type: 'text' }
];

// 2. COMPONENTES DE ESTRUCTURA Y ERROR
class ErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { hasError: false }; }
  static getDerivedStateFromError(error) { return { hasError: true }; }
  render() {
    if (this.state.hasError) return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
        <h1 className="text-2xl">Algo salió mal. <button onClick={() => window.location.reload()}>Recargar</button></h1>
      </div>
    );
    return this.props.children;
  }
}

function Background({ children }) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black text-white">
      <div className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat transition-transform duration-[20s] hover:scale-105"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=2565&auto=format&fit=crop')" }}>
      </div>
      <div className="fixed inset-0 z-0 bg-black/75"></div>
      <div className="relative z-10 min-h-screen flex flex-col">{children}</div>
    </div>
  );
}

// 3. VISTA: BIENVENIDA
function Welcome({ onStart, onAdmin }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) { setError('Por favor completa ambos campos.'); return; }
    onStart({ name, email });
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 animate-fade-in">
      <div className="glass-panel p-8 md:p-12 max-w-lg w-full text-center relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/40 backdrop-blur-md">
        <div className="mb-6 flex justify-center">
          <div className="w-24 h-24 rounded-full bg-black border-2 border-blue-500 overflow-hidden shadow-[0_0_20px_rgba(59,130,246,0.5)]">
            <img src="https://app.trickle.so/storage/public/images/usr_1c3471c318000001/500f4a25-297f-48f8-81d9-e8a05f50c8e2.jpeg" alt="Logo" className="w-full h-full object-cover" />
          </div>
        </div>
        <h1 className="text-4xl font-bold mb-2 text-blue-400">Dualis</h1>
        <h2 className="text-xl font-light mb-8 italic text-gray-300">"Dos experiencias, un solo antojo"</h2>
 <form onSubmit={handleSubmit} className="space-y-6 text-left mt-4">
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-blue-400 uppercase tracking-wider ml-1">Nombre</label>
            <input 
              type="text" 
              value={name} 
              onChange={(e) => setName(e.target.value)}
              className="input-field" 
              placeholder="Tu nombre completo" 
            />
          </div>
          
          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-blue-400 uppercase tracking-wider ml-1">Correo Electrónico</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)}
              className="input-field" 
              placeholder="tu@correo.com" 
            />
          </div>

          {error && <p className="text-red-400 text-sm text-center font-medium">{error}</p>}

          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 py-4 rounded-2xl font-bold text-white transition-all transform hover:scale-[1.02] active:scale-95 shadow-lg shadow-blue-500/20 mt-2">
            Iniciar Encuesta
          </button>
        </form>
        <button onClick={onAdmin} className="mt-8 text-xs text-gray-500 hover:text-blue-400">Acceso Administrativo</button>
      </div>
    </div>
  );
}

// 4. VISTA: ENCUESTA
function Survey({ user, questions, onComplete, onCancel }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;

  const handleOptionSelect = (val) => {
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: val }));
    if (currentQuestion.type === 'single' || currentQuestion.type === 'dropdown' || currentQuestion.type === 'scale' || currentQuestion.type === 'rating') {
      setTimeout(() => handleNext(val), 300);
    }
  };

  const handleNext = (val) => {
    const currentAnswer = val || answers[currentQuestion.id];
    if (!currentAnswer && currentQuestion.type !== 'text') return;
    if (currentIndex < questions.length - 1) setCurrentIndex(prev => prev + 1);
    else handleSubmit();
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    const submissions = JSON.parse(localStorage.getItem('dualis_data') || '[]');
    submissions.push({ user, answers, date: new Date().toISOString() });
    localStorage.setItem('dualis_data', JSON.stringify(submissions));
    setTimeout(() => onComplete(), 1000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-black/60">
      <div className="w-full h-1 bg-gray-800"><div className="h-full bg-blue-500 transition-all duration-500" style={{ width: `${progress}%` }}></div></div>
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full glass-panel p-8 rounded-3xl bg-slate-900/60 backdrop-blur-lg border border-white/10">
          <h2 className="text-2xl font-bold mb-8">{currentQuestion.question}</h2>
          <div className="min-h-[200px] space-y-3">
            {currentQuestion.options?.map(opt => (
              <button key={opt} onClick={() => handleOptionSelect(opt)} className={`w-full text-left p-4 rounded-xl border transition-all ${answers[currentQuestion.id] === opt ? 'border-blue-500 bg-blue-500/10' : 'border-white/10 hover:bg-white/5'}`}>{opt}</button>
            ))}
            {currentQuestion.type === 'text' && <textarea className="input-field min-h-[120px]" onChange={(e) => setAnswers({...answers, [currentQuestion.id]: e.target.value})} />}
            {(currentQuestion.type === 'scale' || currentQuestion.type === 'rating') && (
               <div className="flex justify-between gap-2">
                 {[1,2,3,4,5].map(n => <button key={n} onClick={() => handleOptionSelect(n)} className={`flex-1 py-4 rounded-xl border ${answers[currentQuestion.id] === n ? 'bg-blue-600 border-blue-600' : 'border-white/10'}`}>{n}</button>)}
               </div>
            )}
          </div>
          <div className="mt-8 flex justify-between">
            <button onClick={() => currentIndex > 0 && setCurrentIndex(currentIndex - 1)} className="text-gray-500">Anterior</button>
            <button onClick={() => handleNext()} className="bg-blue-600 px-6 py-2 rounded-lg">{isSubmitting ? 'Enviando...' : 'Siguiente'}</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// 5. VISTA: GRACIAS
function ThankYou({ onReset }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center">
      <div className="glass-panel p-12 rounded-3xl bg-slate-900/50 backdrop-blur-xl border border-white/10">
        <h1 className="text-4xl font-bold text-blue-400 mb-4">¡Gracias!</h1>
        <p className="text-gray-300 mb-8">Tu opinión ha sido registrada con éxito en Dualis.</p>
        <button onClick={onReset} className="px-8 py-3 bg-blue-600 rounded-xl">Nueva Encuesta</button>
      </div>
    </div>
  );
}


// 6. VISTA: ADMIN
function Admin({ onBack }) {
  const [data, setData] = useState([]);
  const [selected, setSelected] = useState(null);

  // Cargar datos
  const loadData = () => {
    const raw = JSON.parse(localStorage.getItem('dualis_data') || '[]');
    setData(raw);
  };

  useEffect(() => {
    loadData();
  }, []);

  // FUNCIÓN PARA BORRAR UN REGISTRO ESPECÍFICO
  const deleteRecord = (timestamp) => {
    if (window.confirm('¿Estás seguro de eliminar este registro?')) {
      const updatedData = data.filter(item => item.date !== timestamp);
      localStorage.setItem('dualis_data', JSON.stringify(updatedData));
      setData(updatedData);
      if (selected && selected.date === timestamp) setSelected(null);
    }
  };

  // FUNCIÓN PARA BORRAR TODO
  const deleteAll = () => {
    if (window.confirm('¡ATENCIÓN! Se borrarán TODOS los registros de Dualis. ¿Continuar?')) {
      localStorage.removeItem('dualis_data');
      setData([]);
      setSelected(null);
    }
  };

  return (
    <div className="min-h-screen p-8 bg-black/90 backdrop-blur-md animate-fade-in">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-blue-400">Panel Admin</h1>
            <p className="text-gray-500 text-sm">Gestiona las respuestas de Dualis</p>
          </div>
          <div className="flex gap-4">
            {data.length > 0 && (
              <button onClick={deleteAll} className="text-red-500 border border-red-500/30 px-4 py-2 rounded-xl hover:bg-red-500 hover:text-white transition-all text-xs font-bold uppercase">
                Borrar Todo
              </button>
            )}
            <button onClick={onBack} className="bg-white/10 text-white px-6 py-2 rounded-xl hover:bg-white/20 transition-all font-bold">
              Volver
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* LISTA DE REGISTROS */}
          <div className="bg-slate-900/50 p-4 rounded-3xl border border-white/10 h-[70vh] overflow-y-auto">
            <h2 className="text-xs font-bold text-gray-500 uppercase mb-4 px-2">Encuestas Recibidas ({data.length})</h2>
            {data.length === 0 ? (
              <p className="text-gray-600 text-center py-10 italic">No hay datos registrados</p>
            ) : (
              data.map((item, i) => (
                <div key={i} className="group relative mb-2">
                  <div 
                    onClick={() => setSelected(item)} 
                    className={`p-4 cursor-pointer rounded-2xl border transition-all ${selected && selected.date === item.date ? 'bg-blue-600/20 border-blue-500' : 'bg-white/5 border-transparent hover:border-white/20'}`}
                  >
                    <div className="font-bold text-white">{item.user.name}</div>
                    <div className="text-[10px] text-gray-400 uppercase tracking-tighter">
                      {new Date(item.date).toLocaleString()}
                    </div>
                  </div>
                  {/* BOTÓN INDIVIDUAL DE ELIMINAR */}
                  <button 
                    onClick={(e) => { e.stopPropagation(); deleteRecord(item.date); }}
                    className="absolute right-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 p-2 text-red-500 hover:bg-red-500/10 rounded-full transition-all"
                    title="Eliminar este registro"
                  >
                    🗑️
                  </button>
                </div>
              ))
            )}
          </div>

          {/* DETALLE DEL REGISTRO */}
          <div className="md:col-span-2 bg-slate-900/50 p-8 rounded-3xl border border-white/10 h-[70vh] overflow-y-auto relative">
            {selected ? (
              <div className="animate-fade-in">
                <div className="flex justify-between items-start mb-8 border-b border-white/10 pb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-white">{selected.user.name}</h3>
                    <p className="text-blue-400">{selected.user.email}</p>
                  </div>
                  <div className="text-right">
                    <span className="bg-blue-500/10 text-blue-400 text-[10px] px-3 py-1 rounded-full border border-blue-500/20 font-bold uppercase">
                      Completado
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {Object.entries(selected.answers).map(([key, val]) => (
                    <div key={key} className="p-4 bg-white/5 rounded-2xl border border-white/5">
                      <div className="text-[10px] text-blue-500 uppercase font-black mb-1 tracking-widest">{key}</div>
                      <div className="text-gray-200">
                        {Array.isArray(val) ? (
                          <div className="flex flex-wrap gap-2 mt-1">
                            {val.map((v, idx) => (
                              <span key={idx} className="bg-white/10 px-2 py-1 rounded text-xs">{v}</span>
                            ))}
                          </div>
                        ) : val}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-gray-600">
                <div className="text-5xl mb-4">📂</div>
                <p className="italic">Selecciona un registro para ver los detalles</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// 7. COMPONENTE PRINCIPAL (APP)
export default function App() {
  const [view, setView] = useState('welcome');
  const [user, setUser] = useState(null);

  return (
    <ErrorBoundary>
      <Background>
        {view === 'welcome' && <Welcome onStart={(d) => { setUser(d); setView('survey'); }} onAdmin={() => setView('admin')} />}
        {view === 'survey' && <Survey user={user} questions={SURVEY_QUESTIONS} onComplete={() => setView('thankyou')} onCancel={() => setView('welcome')} />}
        {view === 'thankyou' && <ThankYou onReset={() => setView('welcome')} />}
        {view === 'admin' && <Admin onBack={() => setView('welcome')} />}
      </Background>
    </ErrorBoundary>
  );
}