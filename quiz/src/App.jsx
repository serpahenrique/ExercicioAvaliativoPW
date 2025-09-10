
import { useState } from 'react'
import { useForm } from 'react-hook-form';
import './App.css'

const cachorros = [
  {
    raca: 'Pastor Belga Malinois',
    origem: 'Bélgica',
    porte: 'Grande',
    expectativaVida: '12 a 15 anos',
    imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtaUVz-5E7myZgb1vqgQQnkWOU1R_hkLbM9A&s'
  },
  {
    raca: 'Cocker spaniel inglês',
    origem: 'Inglaterra',
    porte: 'Médio',
    expectativaVida: '12 a 15 anos',
    imagem: 'https://box4pets.com.br/cdn/shop/articles/cocker-spaniel_1920x.jpg?v=1655305854'
  },
  {
    raca: 'Border Collie',
    origem: 'Escócia',
    porte: 'Médio',
    expectativaVida: '12 a 15 anos',
    imagem:"https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcSUczNO4n7Sog7cpeXfBA-6Vn-nE8W9iA5BZRhpr87DkTKHXW6u_aJSDJpFEIxDQBcqKu_4cVAEnSh13N9isObhqZqO5NA45ykda0wmBw",
  },
  {
    raca: 'Corgi',
    origem: 'País de Gales',
    porte: 'Médio',
    expectativaVida: '12 a 15 anos',
    imagem:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRa9simH--0pbvoRVpnobiv94SeP8yuVmahbA&s",
  },
  {
    raca: 'Galgo Italiano',
    origem: 'Itália',
    porte: 'Pequeno',
    expectativaVida: '12 a 15 anos',
    imagem:"https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Italian_Greyhound_standing_gray.jpg/960px-Italian_Greyhound_standing_gray.jpg",
  }
];

const origens = [
  'Bélgica', 'Inglaterra', 'Escócia', 'País de Gales', 'Itália'
];

function getRandomCachorro() {
  const idx = Math.floor(Math.random() * cachorros.length);
  return cachorros[idx];
}

function App() {
  const [cachorro, setCachorro] = useState(getRandomCachorro());
  const [resultado, setResultado] = useState(null);
  const { register, handleSubmit, reset } = useForm();

  function onSubmit(data) {
    let acertos = 0;
    if (data.raca.trim().toLowerCase() === cachorro.raca.toLowerCase()) acertos++;
    if (data.origem === cachorro.origem) acertos++;
    if (data.expectativaVida.trim() === cachorro.expectativaVida) acertos++;
    if (data.Porte === cachorro.porte.split(' ')[0]) acertos++;

    const percent = Math.round((acertos / 4) * 100);
    setResultado({ acertos, percent });
  }

  function novoCachorro() {
    const novo = getRandomCachorro();
    setCachorro(novo);
    setResultado(null);
    reset();
  }

  return (
    <div className="quiz-container">
      <h1>Quiz de Raças de Cachorros</h1>
      <img src={cachorro.imagem} alt={cachorro.raca} width={200} style={{borderRadius: '10px'}} />
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label>Qual o nome da Raça?</label>
          <input {...register('raca', { required: true })} autoComplete="off" />
        </div>
        <div>
          <label>Qual país de origem?</label>
          <select {...register('origem', { required: true })}>
            <option value="">Selecione</option>
            {origens.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label>Qual a expectativa de vida dele?</label>
          <input {...register('expectativaVida', { required: true })} autoComplete="off" />
        </div>
        <div className='Porte'>
          <label>
            <input type="radio" value="Pequeno"{...register("Porte")}/> Pequeno 
          </label>
          <label>
            <input type="radio" value="Medio"{...register("Porte")}/> Medio 
          </label>
          <label>
            <input type="radio" value="Grande"{...register("Porte")}/> Grande 
          </label>
        </div>
        <button type="submit">Verificar Respostas</button>
        <button type="button" onClick={novoCachorro} style={{marginLeft: '10px'}}>Nova Raça</button>
      </form>
      {resultado && (
        <div className="resultado">
          <h2>Você acertou {resultado.acertos} de 4 ({resultado.percent}%)</h2>
          {resultado.percent === 100 ? (
            <img src="https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExMmRhMmRsaXUyNm8xdXFjcmZ3YnB0djFtMW1tYWQ4cW5iMngwNm1tZyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/Fu3OjBQiCs3s0ZuLY3/giphy.gif" alt="Parabéns você acertou os cachorros!" width={120} />
          ) : (
            <img src="https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExcXB1bG95cWkzN2NmdjFwNXRobDM1NDlsdzNjcnA2a2FlYWFzMnYwcCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/fOfnqPuLA3ZnS4yQfk/giphy.gif" alt="Tente novamente!" width={120} />
          )}
        </div>
      )}
    </div>
  );
}

export default App;