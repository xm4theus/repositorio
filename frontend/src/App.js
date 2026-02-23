/*import React, { useState } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

function App() {
  const [status, setStatus] = useState("Prepare-se para o Duelo!");
  const [vencida, setVencida] = useState(null);
  const [duelando, setDuelando] = useState(false);
  const [lpJogador, setLpJogador] = useState(8000);
  const [lpInimigo, setLpInimigo] = useState(8000);

  const cartas = {
    atacante: { nome: "Pequena Maga Negra", atk: 2000, def: 1700, img: "pequenamaganegra.jpg" },
    defensor: { nome: "Buztestador", atk: 1800, def: 2000, img: "buztestador.jpg", posicao: "ataque" }
  };

  const iniciarDuelo = async () => {
    setDuelando(true);
    setVencida(null);
    
    try {
      const res = await axios.post('http://localhost:5000/duelar', cartas);
      
      // Espera a animação de impacto acontecer
      setTimeout(() => {
        setStatus(res.data.mensagem);
        setVencida(res.data.perdedor);
        setDuelando(false);

        // Atualiza os Life Points
        if (res.data.perdedor === "defensor") {
          setLpInimigo(prev => prev - res.data.dano_lp);
        } else if (res.data.perdedor === "atacante") {
          setLpJogador(prev => prev - res.data.dano_lp);
        }
      }, 1000);
    } catch (error) {
      setStatus("Erro ao conectar com a Arena!");
      setDuelando(false);
    }
  };

  return (
    <div style={{ textAlign: 'center', background: '#1a1a1a', color: 'white', height: '100vh', fontFamily: 'Arial' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '20px', fontSize: '24px', fontWeight: 'bold' }}>
        <div style={{ color: '#ff4d4d' }}>VOCÊ: {lpJogador} LP</div>
        <div style={{ color: '#4da6ff' }}>INIMIGO: {lpInimigo} LP</div>
      </div>

      <h1>Yu-Gi-Oh! Arena</h1>
      <button 
        onClick={iniciarDuelo} 
        disabled={duelando}
        style={{ padding: '15px 30px', fontSize: '18px', cursor: 'pointer', background: '#e67e22', border: 'none', color: 'white', borderRadius: '5px' }}
      >
        {duelando ? "LUTANDO..." : "ATACAR!"}
      </button>
      
      <h3 style={{ margin: '20px' }}>{status}</h3>

      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '50px', marginTop: '30px' }}>
        {/* Carta Sua (Atacante) *//*}/*
        <motion.div 
          animate={
            duelando ? { x: 100 } : 
            vencida === 'atacante' || vencida === 'ambos' ? { opacity: 0, scale: 0, y: 100 } : { x: 0 }
          }
          transition={{ duration: 0.5 }}
        >
          <img src={`http://localhost:5000/cards/${cartas.atacante.img}`} width="220" style={{ borderRadius: '10px', boxShadow: '0 0 15px rgba(0,0,0,0.5)' }} alt="Atacante" />
          <p>ATK: {cartas.atacante.atk} | DEF: {cartas.atacante.def}</p>
        </motion.div>

        <h2 style={{ opacity: duelando ? 1 : 0.2 }}>VS</h2>

        {/* Carta Inimiga (Defensora) *//*}
        <motion.div 
          animate={
            duelando ? { x: -100 } : 
            vencida === 'defensor' || vencida === 'ambos' ? { opacity: 0, rotate: 90, scale: 0.5 } : { x: 0 }
          }
          transition={{ duration: 0.5 }}
        >
          <img src={`http://localhost:5000/cards/${cartas.defensor.img}`} width="220" style={{ borderRadius: '10px', boxShadow: '0 0 15px rgba(0,0,0,0.5)' }} alt="Defensor" />
          <p>ATK: {cartas.defensor.atk} | DEF: {cartas.defensor.def}</p>
        </motion.div>
      </div>
    </div>
  );
}

export default App;*/

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

function App() {
  // Seus Decks de Cartas
  const [meuDeck, setMeuDeck] = useState([
    { nome: "Pequena Maga Negra", atk: 2000, img: "pequenamaganegra.jpg" },
    { nome: "Mago Negro", atk: 2500, img: "magonegro.jpg" }, // Adicione as imagens na pasta!
    { nome: "Dragão Bebê", atk: 1200, img: "dragaobebe.jpg" },
    { nome: "Castor Guerreiro", atk: 1200, img: "castorguerreiro.jpg" },
    { nome: "Dragão Branco de Olhos Azuis", atk: 1200, img: "dragaobrancodeolhosazuis.jpg" },
    { nome: "Dragão Negro de Olhos Vermelhos", atk: 1200, img: "dragaonegrodeolhosvermelhos.jpg" },
    { nome: "Elfo Mistico", atk: 1200, img: "elfomistico.jpg" },
    { nome: "Elfos Gêmeos", atk: 1200, img: "elfosgemeos.jpg" },
    { nome: "Kuriboh", atk: 1200, img: "kuriboh.jpg" },
    {nome: "Rei Caveira", atk: 2500, img: "reicaveira.jpg" }

  ]);

  const [deckInimigo, setDeckInimigo] = useState([
    { nome: "Buztestador", atk: 1800, img: "buztestador.jpg", posicao: "ataque" },
    { nome: "Dragão Branco", atk: 3000, img: "dragao.jpg", posicao: "ataque" },
    { nome: "Zumbi", atk: 800, img: "zumbi.jpg", posicao: "ataque" }
  ]);

  const [indiceMeu, setIndiceMeu] = useState(0);
  const [indiceInimigo, setIndiceInimigo] = useState(0);
  const [status, setStatus] = useState("Inicie o Duelo!");
  const [duelando, setDuelando] = useState(false);

  const meuLp = 8000; // Simplificado para focar nas cartas

  const iniciarDuelo = async () => {
    if (indiceMeu >= meuDeck.length || indiceInimigo >= deckInimigo.length) {
        setStatus("O Duelo acabou!");
        return;
    }

    setDuelando(true);
    const minhaCarta = meuDeck[indiceMeu];
    const cartaInimiga = deckInimigo[indiceInimigo];

    try {
      const res = await axios.post('http://localhost:5000/duelar', {
        atacante: minhaCarta,
        defensor: cartaInimiga
      });

      setTimeout(() => {
        setStatus(res.data.mensagem);
        
        // Lógica de Substituição
        if (res.data.perdedor === "defensor") {
            setIndiceInimigo(prev => prev + 1); // Inimigo perdeu, vem o próximo
        } else if (res.data.perdedor === "atacante") {
            setIndiceMeu(prev => prev + 1); // Você perdeu, vem a sua próxima
        } else {
            setIndiceMeu(prev => prev + 1);
            setIndiceInimigo(prev => prev + 1);
        }
        setDuelando(false);
      }, 1000);

    } catch (e) {
      setStatus("Erro na Arena!");
      setDuelando(false);
    }
  };

  return (
    <div style={{ textAlign: 'center', background: '#121212', color: 'white', height: '100vh', padding: '20px' }}>
      <h1>Yu-Gi-Oh Survival</h1>
      
      <button 
        onClick={iniciarDuelo} 
        disabled={duelando || indiceMeu >= meuDeck.length || indiceInimigo >= deckInimigo.length}
        style={{ padding: '15px 30px', background: 'gold', cursor: 'pointer', fontWeight: 'bold' }}
      >
        {duelando ? "COMBATENDO..." : "PRÓXIMO EMBATE"}
      </button>

      <h2>{status}</h2>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '100px', marginTop: '50px' }}>
        
        {/* Sua Carta Atual */}
        <div>
          <h3>Sua Carta (Nº {indiceMeu + 1})</h3>
          <AnimatePresence mode="wait">
            {meuDeck[indiceMeu] ? (
              <motion.div
                key={meuDeck[indiceMeu].nome}
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.5, y: 100 }}
              >
                <img src={`http://localhost:5000/cards/${meuDeck[indiceMeu].img}`} width="200" alt="Sua" />
                <p>{meuDeck[indiceMeu].nome} (ATK: {meuDeck[indiceMeu].atk})</p>
              </motion.div>
            ) : <p>DECK VAZIO!</p>}
          </AnimatePresence>
        </div>

        {/* Carta Inimiga Atual */}
        <div>
          <h3>Inimigo (Nº {indiceInimigo + 1})</h3>
          <AnimatePresence mode="wait">
            {deckInimigo[indiceInimigo] ? (
              <motion.div
                key={deckInimigo[indiceInimigo].nome}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
              >
                <img src={`http://localhost:5000/cards/${deckInimigo[indiceInimigo].img}`} width="200" alt="Inimiga" />
                <p>{deckInimigo[indiceInimigo].nome} (ATK: {deckInimigo[indiceInimigo].atk})</p>
              </motion.div>
            ) : <p>DERROTADO!</p>}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}

export default App;
