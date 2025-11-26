const weddingDate = new Date('2026-04-25T19:00:00-03:00');
const countdownRefs = {
  days: document.querySelector('[data-unit="days"]'),
  hours: document.querySelector('[data-unit="hours"]'),
  minutes: document.querySelector('[data-unit="minutes"]'),
  seconds: document.querySelector('[data-unit="seconds"]'),
};

const currencyFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  minimumFractionDigits: 2,
});

function pad(value) {
  return String(value).padStart(2, '0');
}

function updateCountdown() {
  const now = new Date();
  const diff = weddingDate - now;

  if (diff <= 0) {
    Object.values(countdownRefs).forEach((node) => {
      if (node) node.textContent = '00';
    });
    return;
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / (60 * 60 * 24));
  const hours = Math.floor((totalSeconds % (60 * 60 * 24)) / (60 * 60));
  const minutes = Math.floor((totalSeconds % (60 * 60)) / 60);
  const seconds = totalSeconds % 60;

  if (countdownRefs.days) countdownRefs.days.textContent = pad(days);
  if (countdownRefs.hours) countdownRefs.hours.textContent = pad(hours);
  if (countdownRefs.minutes) countdownRefs.minutes.textContent = pad(minutes);
  if (countdownRefs.seconds) countdownRefs.seconds.textContent = pad(seconds);
}

updateCountdown();
setInterval(updateCountdown, 1000);

const scrollTrigger = document.querySelector('[data-scroll]');
if (scrollTrigger) {
  scrollTrigger.addEventListener('click', () => {
    const target = document.getElementById(scrollTrigger.dataset.scroll);
    target?.scrollIntoView({ behavior: 'smooth' });
  });
}

const gifts = [
  { value: 150, title: 'Aula de Dança Maluca', description: 'Para aprendermos uns passos engraçados' },
  { value: 200, title: 'Kit Karaokê em Casa', description: 'Microfone e som para shows caseiros' },
  { value: 350, title: 'Sessão de Fotos Divertida', description: 'Com fantasias e muitas risadas' },
  { value: 180, title: 'Jantar Fondue', description: 'Uma noite deliciosa e divertida' },
  { value: 220, title: 'Kit Jogos de Tabuleiro', description: 'Para noites de diversão em casa' },
  { value: 280, title: 'Aula de Culinária Temática', description: 'Aprender receitas engraçadas juntos' },
  { value: 160, title: 'Piquenique Especial', description: 'Com cesta, toalha e guloseimas' },
  { value: 240, title: 'Ingresso Parque de Diversões', description: 'Para nos sentirmos crianças novamente' },
  { value: 190, title: 'Kit Cinema em Casa', description: 'Pipoca, snacks e streaming' },
  { value: 200, title: 'Experiência Escape Room', description: 'Desafio para resolver juntos' },
  { value: 400, title: 'Passeio de Bicicleta', description: 'Bikes para pedalar pela cidade' },
  { value: 170, title: 'Aula de Pintura', description: 'Para criarmos arte juntos' },
  { value: 150, title: 'Kit Café Especial', description: 'Cafés gourmet e acessórios' },
  { value: 320, title: 'Massagem Relaxante a Dois', description: 'Momento zen para relaxar' },
  { value: 380, title: 'Tour Gastronômico', description: 'Provar várias culinárias' },
  { value: 300, title: 'Aula de Surf', description: 'Aventura nas ondas' },
  { value: 250, title: 'Noite de Astronomia', description: 'Telescópio e guia das estrelas' },
  { value: 180, title: 'Aula de Improviso Teatral', description: 'Para dar muitas risadas' },
  { value: 600, title: 'Passeio de Balão', description: 'Vista incrível das alturas' },
  { value: 200, title: 'Kit Plantas para Casa', description: 'Vasos, terra e plantinhas' },
  { value: 400, title: 'Tarde no Spa', description: 'Relaxamento completo' },
  { value: 220, title: 'Aula de Coquetelaria', description: 'Aprender drinks divertidos' },
  { value: 300, title: 'Ingresso Show Musical', description: 'Noite cultural animada' },
  { value: 450, title: 'Kit Acampamento', description: 'Barraca e equipamentos' },
  { value: 260, title: 'Passeio de Caiaque', description: 'Aventura aquática' },
  { value: 190, title: 'Aula de Cerâmica', description: 'Criar peças únicas' },
  { value: 240, title: 'Tour de Cervejarias', description: 'Conhecer cervejas artesanais' },
  { value: 200, title: 'Noite Temática em Casa', description: 'Decoração + comida temática' },
  { value: 180, title: 'Aula de Yoga para Casais', description: 'Equilíbrio e conexão' },
  { value: 160, title: 'Kit Sobremesas Gourmet', description: 'Doces especiais' },
  { value: 220, title: 'Passeio de Trem Turístico', description: 'Viagem nostálgica' },
  { value: 250, title: 'Experiência Realidade Virtual', description: 'Diversão tecnológica' },
  { value: 170, title: 'Aula de Salsa', description: 'Ritmo e diversão' },
  { value: 280, title: 'Kit Pet para Nosso Futuro Bichinho', description: 'Caminha, tigelas e brinquedos' },
  { value: 200, title: 'Noite Observação Pássaros', description: 'Binóculo e guia' },
  { value: 230, title: 'Aula de Mixologia', description: 'Arte dos drinks' },
  { value: 350, title: 'Passeio de Quadriciclo', description: 'Aventura radical' },
  { value: 210, title: 'Workshop de Fotografia Analógica', description: 'Registrar momentos com charme retrô' },
  { value: 270, title: 'Retiro de Bem-Estar', description: 'Relaxar antes do grande momento' },
  { value: 1000, title: 'Lua de Mel dos Sonhos', description: 'A maior aventura de todas' },
];

const pixConfig = {
  key: 'pix.leonardo.natacha@email.com',
  baseUrl: 'https://pix.bcb.gov.br/api/v1/qr-code/static/1234567890',
};

const giftGrid = document.getElementById('gift-grid');
const modal = document.getElementById('pix-modal');
const modalGift = document.getElementById('modal-gift');
const pixKeyElement = document.getElementById('pix-key');
const copyButton = document.getElementById('copy-key');
const confirmButton = document.getElementById('confirm-presence');

function slugify(text) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function openPixModal(gift) {
  const readableValue = currencyFormatter.format(gift.value);
  pixKeyElement.textContent = pixConfig.key;
  modalGift.textContent = `${gift.title} • Valor sugerido ${readableValue}`;

  if (typeof modal.showModal === 'function') {
    modal.showModal();
  } else {
    modal.setAttribute('open', '');
  }
}

function closeModal() {
  if (typeof modal.close === 'function') {
    modal.close();
  } else {
    modal.removeAttribute('open');
  }
}

function createGiftCard(gift) {
  const card = document.createElement('article');
  card.className = 'gift-card';
  card.innerHTML = `
    <span class="gift-card__icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" role="presentation" focusable="false">
        <path
          d="M20 7h-1.4a2.6 2.6 0 0 0-4.6-2 2.6 2.6 0 0 0-4.6 2H8a2 2 0 0 0-2 2v2h12V9a2 2 0 0 1 2-2z"
          fill="currentColor"
          opacity="0.25"
        />
        <path
          d="M4 11h16v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9zm7-6a1.1 1.1 0 0 0-1.1-1A1.9 1.9 0 0 0 8 6h2a1 1 0 0 0 1-1zm2 0a1 1 0 0 0 1-1 1.9 1.9 0 0 0-1.9-2 1.1 1.1 0 0 0-1.1 1v2z"
          fill="currentColor"
        />
      </svg>
    </span>
    <p class="gift-card__value">Valor sugerido ${currencyFormatter.format(gift.value)}</p>
    <h3 class="gift-card__title">${gift.title}</h3>
    <p>${gift.description}</p>
    <button class="btn" type="button">Clique para presentear →</button>
  `;

  const button = card.querySelector('button');
  button.addEventListener('click', () => openPixModal(gift));
  return card;
}

if (giftGrid) {
  gifts.forEach((gift) => {
    giftGrid.appendChild(createGiftCard(gift));
  });
}

modal?.addEventListener('click', (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

modal?.querySelector('[data-close]')?.addEventListener('click', closeModal);

copyButton?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(pixConfig.key);
    const originalLabel = copyButton.textContent;
    copyButton.textContent = 'Chave copiada!';
    setTimeout(() => {
      copyButton.textContent = originalLabel;
    }, 2000);
  } catch (error) {
    copyButton.textContent = 'Erro ao copiar';
    setTimeout(() => {
      copyButton.textContent = 'Copiar chave';
    }, 2000);
  }
});

confirmButton?.addEventListener('click', () => {
  const count = prompt('Quantas pessoas irão comparecer?');
  if (!count) return;
  const names = prompt('Digite os nomes das pessoas (separe por vírgulas):');
  if (names === null) return;
  const encodedMessage = encodeURIComponent(
    `Olá Leonardo e Natacha, confirmo presença para ${count} pessoa(s): ${names || 'Nomes não informados'}.`
  );
  const whatsappUrl = `https://wa.me/5511971305332?text=${encodedMessage}`;
  window.open(whatsappUrl, '_blank');
});
