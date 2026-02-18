
import React, { useState, useEffect } from 'react';
import { INGREDIENTS, SANDWICHES } from './constants';
import { GameState, SandwichRecipe } from './types';
import { CheckCircle, XCircle, ArrowRight, Play, Trophy, ChefHat, RotateCcw, Trash2, Info } from 'lucide-react';

const App: React.FC = () => {
  // 1. ESTADOS
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const CLAVE_SECRETA = "john"; 

  const [shuffledSandwiches, setShuffledSandwiches] = useState<SandwichRecipe[]>(() => 
    [...SANDWICHES].sort(() => Math.random() - 0.5)
  );

  const [gameState, setGameState] = useState<GameState>({
    score: 0,
    currentSandwichIndex: 0,
    completedSandwiches: [],
    status: 'INTRO',
    userAttempt: []
  });

  const [feedback, setFeedback] = useState<any>(null);
  const [attemptsLeft, setAttemptsLeft] = useState(2);

  // 2. VARIABLES DERIVADAS
  const currentRecipe = shuffledSandwiches[gameState.currentSandwichIndex];

  // 3. FUNCIONES DE LÓGICA
  const startGame = () => {
    setGameState({
      status: 'PLAYING',
      currentSandwichIndex: 0,
      completedSandwiches: [],
      score: 0,
      userAttempt: []
    });
    setAttemptsLeft(2);
    setFeedback(null);
  };

  const addIngredient = (id: string) => {
    if (gameState.status !== 'PLAYING') return;
    setGameState(prev => ({
      ...prev,
      userAttempt: [...prev.userAttempt, id]
    }));
  };

  const checkSandwich = () => {
    if (!currentRecipe) return;

    const isCorrect = JSON.stringify(gameState.userAttempt) === JSON.stringify(currentRecipe.ingredients);
    
    let message = isCorrect ? "Excellent! Perfect recipe" : "Incorrect Recipe.";
    let scoreEarned = isCorrect ? 100 : 0;

    if (!isCorrect && attemptsLeft > 1) {
      message = "Incorrect. 1 attempt left!";
    }

    setFeedback({
      correct: isCorrect,
      recipe: currentRecipe.ingredients,
      message: message
    });

    setGameState(prev => ({
      ...prev,
      status: 'FEEDBACK',
      score: prev.score + scoreEarned,
      completedSandwiches: isCorrect ? [...prev.completedSandwiches, currentRecipe.id] : prev.completedSandwiches
    }));
  };

  const nextStep = () => {
    if (!feedback.correct && attemptsLeft > 1) {
      setAttemptsLeft(1);
      setGameState(prev => ({ ...prev, status: 'PLAYING', userAttempt: [] }));
      setFeedback(null);
      return;
    }

    const nextIndex = gameState.currentSandwichIndex + 1;
    if (nextIndex >= shuffledSandwiches.length) {
      setGameState(prev => ({ ...prev, status: 'GAMEOVER' }));
    } else {
      setAttemptsLeft(2);
      setGameState(prev => ({
        ...prev,
        currentSandwichIndex: nextIndex,
        status: 'PLAYING',
        userAttempt: []
      }));
    }
    setFeedback(null);
  };

  const getIngredientById = (id: string) => INGREDIENTS.find(i => i.id === id);

  // LOGIN SCREEN
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-3xl shadow-2xl max-w-sm w-full text-center border-b-8 border-slate-200">
          <ChefHat size={40} className="mx-auto text-orange-500 mb-4" />
          <h2 className="text-2xl font-black mb-6 text-slate-800 uppercase tracking-tight">Private Access</h2>
          <input
            type="password"
            placeholder="Enter Password"
            className="w-full p-4 border-2 border-slate-200 rounded-xl mb-4 text-center font-bold focus:border-orange-500 outline-none transition-all"
            value={passwordInput}
            onChange={(e) => setPasswordInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && passwordInput === CLAVE_SECRETA && setIsAuthenticated(true)}
          />
          <button
            onClick={() => {
              if (passwordInput === CLAVE_SECRETA) {
                setIsAuthenticated(true);
              } else {
                alert("Incorrect Password");
              }
            }}
            className="w-full bg-slate-800 text-white py-4 rounded-xl font-bold hover:bg-black transition-colors shadow-lg"
          >
            LOGIN
          </button>
        </div>
      </div>
    );
  }

  // INTRO SCREEN
  if (gameState.status === 'INTRO') {
    return (
      <div className="relative min-h-screen bg-orange-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-8 text-center p-6">
          <img src="/images/Portada.jpg" alt="Logo" className="max-w-md w-full h-auto drop-shadow-2xl rounded-3xl" />
          <button onClick={startGame} className="bg-orange-500 text-white px-12 py-6 rounded-2xl font-black text-2xl shadow-xl hover:scale-105 active:scale-95 transition-transform flex items-center gap-3">
            <Play fill="white" /> START ACADEMY
          </button>
          </div>
       
          <div className="absolute bottom-6 right-8 text-[10px] font-black text-orange-900/30 uppercase tracking-[0.2em] pointer-events-none">
           Designed by John Munera
          </div>
        </div>
    
    );
  }

  // GAMEOVER SCREEN
  if (gameState.status === 'GAMEOVER') {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white p-6">
        <div className="text-center max-w-md">
          <Trophy size={100} className="mx-auto text-yellow-400 mb-6 animate-bounce" />
          <h1 className="text-5xl font-black mb-4 uppercase tracking-tighter">Training Complete</h1>
          <p className="text-xl mb-10 opacity-70">You mastered {gameState.completedSandwiches.length} out of {SANDWICHES.length} recipes.</p>
          <button onClick={startGame} className="bg-white text-slate-900 px-10 py-5 rounded-2xl font-black uppercase shadow-white/20 shadow-lg hover:bg-orange-500 hover:text-white transition-all">Restart Training</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row h-screen overflow-hidden">
      {/* Sidebar - Angosta (w-64) */}
      <aside className="w-full md:w-64 bg-white p-5 border-r border-slate-200 shadow-sm flex flex-col z-40 shrink-0">
        <div className="flex items-center gap-2 mb-6">
          <ChefHat className="text-orange-500" size={24} />
          <h2 className="font-black text-lg text-slate-800 uppercase leading-none tracking-tighter">Wright's<br/><span className="text-[9px] text-slate-400 tracking-[0.2em]">Master Academy</span></h2>
        </div>

        <div className="space-y-4">
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Current Order:</p>
            <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 shadow-inner">
              <h2 className="text-xl font-black text-orange-600 uppercase leading-tight">{currentRecipe?.name}</h2>
            </div>
          </div>
          
          <div className="flex items-center justify-between bg-slate-50 p-3 rounded-xl border border-slate-200">
            <span className="text-xs font-bold text-slate-500 uppercase">Attempts:</span>
            <span className={`text-sm font-black px-2 py-0.5 rounded-full ${attemptsLeft === 1 ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
              {attemptsLeft}
            </span>
          </div>

          <div className="pt-2">
           
            <img 
              src="/images/Portada.jpg" 
              alt="Reference" 
              className="w-full h-auto rounded-xl shadow-md border border-slate-200 grayscale-[0.5] hover:grayscale-0 transition-all cursor-zoom-in"
            />
          </div>
        </div>

        <div className="mt-auto pt-4 border-t border-slate-100">
          <div className="flex justify-between items-center mb-1.5">
            <span className="text-[10px] font-black text-slate-400 uppercase">Progress</span>
            <span className="text-[10px] font-black text-slate-800">{gameState.completedSandwiches.length}/{SANDWICHES.length}</span>
          </div>
          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-orange-500 transition-all duration-500" style={{ width: `${(gameState.completedSandwiches.length / SANDWICHES.length) * 100}%` }} />
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col p-4 md:p-6 gap-4 overflow-y-auto h-full">
        
        {/* DESPENSA - Grid expandido dentro de una section */}
        <section className="bg-white p-4 rounded-3xl border border-slate-200 shadow-sm shrink-0">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Select Ingredients</h3>
            <div className="flex gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-[9px] font-bold text-slate-400 uppercase">Ready for assembly</span>
            </div>
          </div>
          <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 xl:grid-cols-8 gap-2">
            {INGREDIENTS.map(ing => (
              <button 
                key={ing.id} 
                onClick={() => addIngredient(ing.id)} 
                className="group bg-white p-1.5 rounded-2xl border border-slate-100 hover:border-orange-500 hover:shadow-lg transition-all active:scale-90 flex flex-col items-center gap-1"
              >
                <div className="w-14 h-14 md:w-12 md:h-12 flex items-center justify-center p-1">
                  <img src={ing.imageUrl} alt={ing.name} className="w-full h-full object-contain group-hover:scale-110 transition-transform" />
                </div>
                <p className="text-[8px] md:text-[9px] text-center font-black uppercase text-slate-500 leading-none truncate w-full">{ing.name}</p>
              </button>
            ))}
          </div>
        </section>

        {/* WORKSTATION SIMULATOR - RESTAURADA A H-[600PX] */}
        <div className="relative bg-white rounded-[2.5rem] shadow-2xl border-4 border-slate-200 overflow-hidden flex flex-col h-[500px] shrink-0">
          
          {/* Header */}
          <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-30 bg-gradient-to-b from-white/80 to-transparent backdrop-blur-[2px]">
            <h3 className="font-black text-slate-800 tracking-tight text-3xl italic">WORKSTATION</h3>
            <div className="flex gap-2">
               <button onClick={() => setGameState(prev => ({...prev, userAttempt: prev.userAttempt.slice(0, -1)}))} className="bg-slate-800 text-white w-10 h-10 rounded-full flex items-center justify-center shadow-lg hover:bg-black active:scale-90 transition-all">
                <RotateCcw size={16} />
              </button>
              <button onClick={() => setGameState(prev => ({...prev, userAttempt: []}))} className="bg-red-500 text-white px-6 py-2 rounded-full text-xs font-black shadow-lg hover:bg-red-600 active:scale-95 transition-all uppercase tracking-widest">
                CLEAR TABLE
              </button>
            </div>
          </div>

          {/* Construcción del Sandwich */}
          <div 
            className="relative flex-1 flex items-center justify-center overflow-hidden"
            style={{
              backgroundImage: `url('/images/Cuttingboard.jpg')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          >
            <div className="absolute inset-0 bg-black/5 pointer-events-none shadow-inner"></div>

            {/* Ticket List (Izquierda) */}
            <div className="absolute left-6 bottom-6 top-24 w-44 z-30 flex flex-col-reverse gap-1.5 overflow-y-auto pr-2 custom-scrollbar">
              {gameState.userAttempt.map((id, idx) => {
                const ing = getIngredientById(id);
                return (
                  <div 
                    key={idx} 
                    className="flex items-center gap-2 bg-white/90 backdrop-blur-md p-2 rounded-xl shadow-sm border-l-4 border-orange-500 animate-in slide-in-from-left duration-200"
                  >
                    <span className="flex-shrink-0 w-4 h-4 bg-slate-800 text-white text-[8px] flex items-center justify-center rounded-full font-black">
                      {idx + 1}
                    </span>
                    <span className="text-[10px] font-black text-slate-700 uppercase truncate">
                      {ing?.name}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Renderizado de Capas */}
            <div className="relative w-72 h-72 md:w-96 md:h-96 flex items-center justify-center">
              {gameState.userAttempt.length === 0 ? (
                <div className="text-white/40 font-black text-4xl uppercase tracking-[0.2em] text-center animate-pulse drop-shadow-lg italic">
                  Place first <br/> ingredient
                </div>
              ) : (
                gameState.userAttempt.map((id, idx) => {
                  const ing = getIngredientById(id);
                  const timesUsedBefore = gameState.userAttempt.slice(0, idx).filter(prevId => prevId === id).length;
                  let imageToShow = ing?.visualUrl || ing?.imageUrl;
                  
                  if (timesUsedBefore > 0 && ing?.topImageUrl) {
                    imageToShow = ing.topImageUrl;
                  }

                  return (
                    <img
                      key={idx}
                      src={imageToShow} 
                      alt=""
                      className="absolute w-64 h-64 md:w-80 md:h-80 object-contain transition-all duration-500 ease-out animate-in slide-in-from-top-10"
                      style={{
                        transform: `translateY(-${idx * 7}px) scale(${ing?.scale || 1}) rotate(${idx % 2 === 0 ? 1 : -1}deg)`,
                        filter: `drop-shadow(0 ${idx * 1.5}px 3px rgba(0,0,0,0.4))`,
                        zIndex: idx,
                        opacity: ing?.visualUrl ? 0.9 : 1 
                      }}
                    />
                  );
                })
              )}
            </div>

            {/* Contador de Capas */}
            <div className="absolute bottom-6 right-6 bg-slate-900/40 backdrop-blur-xl text-white px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] border border-white/20">
              Layers: {gameState.userAttempt.length}
            </div>
          </div>

          {/* Footer UI */}
          <div className="p-6 bg-white border-t-2 border-slate-100 shrink-0">
            <button
              onClick={checkSandwich}
              disabled={gameState.userAttempt.length === 0}
              className={`w-full py-5 rounded-3xl font-black text-2xl transition-all tracking-widest ${
                gameState.userAttempt.length > 0 
                  ? 'bg-green-500 text-white shadow-[0_8px_0_rgb(21,128,61)] active:shadow-none active:translate-y-2 hover:bg-green-600' 
                  : 'bg-slate-100 text-slate-300 cursor-not-allowed'
              }`}
            >
              COMPLETE ORDER
            </button>
          </div>
        </div>
      </main>

      {/* FEEDBACK MODAL */}
      {gameState.status === 'FEEDBACK' && feedback && (
        <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-md flex items-center justify-center z-[100] p-4">
          <div className="bg-white rounded-[3rem] p-10 max-w-sm w-full text-center shadow-2xl border-b-[12px] border-slate-200 animate-in zoom-in duration-300">
            <div className="mb-6 scale-125">
              {feedback.correct ? <CheckCircle size={64} className="text-green-500 mx-auto" /> : <XCircle size={64} className="text-red-500 mx-auto" />}
            </div>
            <h2 className={`text-3xl font-black mb-3 uppercase tracking-tighter ${feedback.correct ? 'text-green-600' : 'text-red-600'}`}>{feedback.message}</h2>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-8">Recipe Mastery: {feedback.correct ? '100%' : 'Needs Review'}</p>
            <button onClick={nextStep} className="w-full bg-slate-900 text-white py-5 rounded-[1.5rem] font-black text-xl flex items-center justify-center gap-3 hover:bg-black active:scale-95 transition-all shadow-xl">
              {feedback.correct || attemptsLeft === 1 ? 'CONTINUE' : 'TRY AGAIN'} <ArrowRight size={24} />
            </button>
          </div>
        </div>
      )}

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.1); border-radius: 10px; }
      `}</style>
    </div>
  );
};

export default App;
