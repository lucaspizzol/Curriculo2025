// ===== GLOBAL VARIABLES =====
let currentReviewIndex = 0;
let reviewInterval;
let chartInstance;
let currentChartType = 'faturamento';
let currentPeriod = 'hoje';
let pricingMode = 'monthly'; // 'monthly' or 'yearly'

// ===== DOM CONTENT LOADED =====
document.addEventListener('DOMContentLoaded', function() {
  initializeHeader();
  initializeTypingAnimation();
  initializeDashboard();
  initializeFeatureTabs();
  initializePlansToggle();
  initializeReviewsCarousel();
  initializeSupportChat();
  initializeWhatsApp();
  initializeCurrentYear();
  initializeScrollAnimations();
});

// ===== HEADER FUNCTIONALITY =====
function initializeHeader() {
  const header = document.querySelector('.header');
  const hamburger = document.getElementById('hamburger');
  const menu = document.getElementById('menu');

  // Scroll behavior
  window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile menu toggle
  if (hamburger && menu) {
    hamburger.addEventListener('click', () => {
      menu.classList.toggle('active');
      hamburger.classList.toggle('active');
    });
  }

  // Smooth scroll for navigation links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// ===== TYPING ANIMATION =====
function initializeTypingAnimation() {
  const typingElement = document.getElementById('typing-text');
  if (!typingElement) return;

  const phrases = [
    'Sistema completo para barbearias modernas',
    'Agendamentos inteligentes e automatizados',
    'Controle financeiro e relatórios avançados',
    'Aumente seu faturamento em até 150%',
    'Transforme sua barbearia em negócio digital'
  ];

  let currentPhraseIndex = 0;
  let currentCharIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function typeText() {
    const currentPhrase = phrases[currentPhraseIndex];
    
    if (isDeleting) {
      typingElement.textContent = currentPhrase.substring(0, currentCharIndex - 1);
      currentCharIndex--;
      typingSpeed = 50;
    } else {
      typingElement.textContent = currentPhrase.substring(0, currentCharIndex + 1);
      currentCharIndex++;
      typingSpeed = 100;
    }

    if (!isDeleting && currentCharIndex === currentPhrase.length) {
      typingSpeed = 2000; // Pause at end
      isDeleting = true;
    } else if (isDeleting && currentCharIndex === 0) {
      isDeleting = false;
      currentPhraseIndex = (currentPhraseIndex + 1) % phrases.length;
      typingSpeed = 500; // Pause before next phrase
    }

    setTimeout(typeText, typingSpeed);
  }

  typeText();
}

// ===== DASHBOARD FUNCTIONALITY =====
function initializeDashboard() {
  initializeDashboardTabs();
  initializeKPIs();
  initializeChart();
}

function initializeDashboardTabs() {
  const tabs = document.querySelectorAll('.dash-tab');
  
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Remove active class from all tabs
      tabs.forEach(t => t.classList.remove('active'));
      // Add active class to clicked tab
      tab.classList.add('active');
      
      // Update current period
      currentPeriod = tab.dataset.period;
      
      // Update KPIs and chart
      updateKPIs();
      updateChart();
    });
  });
}

function initializeKPIs() {
  const kpis = document.querySelectorAll('.kpi');
  
  kpis.forEach(kpi => {
    kpi.addEventListener('click', () => {
      // Add click animation
      kpi.style.transform = 'scale(0.95)';
      setTimeout(() => {
        kpi.style.transform = '';
      }, 150);
    });
  });

  // Animate progress bars on load
  setTimeout(() => {
    const progressBars = document.querySelectorAll('.progress-bar');
    progressBars.forEach(bar => {
      const progress = bar.style.getPropertyValue('--progress');
      bar.style.setProperty('--progress', '0%');
      setTimeout(() => {
        bar.style.setProperty('--progress', progress);
      }, 500);
    });
  }, 1000);
}

function updateKPIs() {
  const kpiData = {
    hoje: {
      faturamento: 'R$ 1.850',
      agendamentos: '23',
      ticket: 'R$ 42'
    },
    semana: {
      faturamento: 'R$ 12.400',
      agendamentos: '156',
      ticket: 'R$ 41'
    },
    mes: {
      faturamento: 'R$ 48.200',
      agendamentos: '620',
      ticket: 'R$ 43'
    },
    ano: {
      faturamento: 'R$ 520.000',
      agendamentos: '7.200',
      ticket: 'R$ 45'
    }
  };

  const data = kpiData[currentPeriod];
  
  // Animate KPI updates
  Object.keys(data).forEach(key => {
    const element = document.getElementById(`kpi-${key}`);
    if (element) {
      element.style.opacity = '0.5';
      setTimeout(() => {
        element.textContent = data[key];
        element.style.opacity = '1';
      }, 200);
    }
  });
}

function initializeChart() {
  const ctx = document.getElementById('performanceChart');
  if (!ctx) return;

  const chartData = {
    faturamento: {
      labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
      data: [1200, 1800, 1600, 2200, 2800, 3200, 1900],
      backgroundColor: 'rgba(99, 102, 241, 0.1)',
      borderColor: '#6366f1',
      label: 'Faturamento (R$)'
    },
    agendamentos: {
      labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
      data: [18, 25, 22, 32, 38, 42, 28],
      backgroundColor: 'rgba(245, 158, 11, 0.1)',
      borderColor: '#f59e0b',
      label: 'Agendamentos'
    },
    clientes: {
      labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
      data: [5, 8, 6, 12, 15, 18, 9],
      backgroundColor: 'rgba(16, 185, 129, 0.1)',
      borderColor: '#10b981',
      label: 'Novos Clientes'
    }
  };

  chartInstance = new Chart(ctx, {
    type: 'line',
    data: {
      labels: chartData[currentChartType].labels,
      datasets: [{
        label: chartData[currentChartType].label,
        data: chartData[currentChartType].data,
        backgroundColor: chartData[currentChartType].backgroundColor,
        borderColor: chartData[currentChartType].borderColor,
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: chartData[currentChartType].borderColor,
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          backgroundColor: 'rgba(17, 24, 39, 0.95)',
          titleColor: '#ffffff',
          bodyColor: '#ffffff',
          borderColor: '#6366f1',
          borderWidth: 1,
          cornerRadius: 8,
          displayColors: false,
          callbacks: {
            title: function(context) {
              return `${context[0].label}`;
            },
            label: function(context) {
              const label = context.dataset.label;
              const value = context.parsed.y;
              if (currentChartType === 'faturamento') {
                return `${label}: R$ ${value.toLocaleString()}`;
              }
              return `${label}: ${value}`;
            }
          }
        }
      },
      scales: {
        x: {
          grid: {
            display: false
          },
          ticks: {
            color: '#6b7280',
            font: {
              weight: '500'
            }
          }
        },
        y: {
          grid: {
            color: 'rgba(229, 231, 235, 0.5)'
          },
          ticks: {
            color: '#6b7280',
            font: {
              weight: '500'
            },
            callback: function(value) {
              if (currentChartType === 'faturamento') {
                return 'R$ ' + value.toLocaleString();
              }
              return value;
            }
          }
        }
      },
      interaction: {
        intersect: false,
        mode: 'index'
      },
      animation: {
        duration: 1000,
        easing: 'easeInOutQuart'
      }
    }
  });

  // Chart control buttons
  const chartButtons = document.querySelectorAll('.chart-btn');
  chartButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      chartButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      currentChartType = btn.dataset.chart;
      updateChart();
    });
  });
}

function updateChart() {
  if (!chartInstance) return;

  // Dados específicos por período
  const periodData = {
    hoje: {
      faturamento: {
        labels: ['9h', '10h', '11h', '12h', '13h', '14h', '15h', '16h', '17h', '18h'],
        data: [120, 180, 220, 280, 320, 380, 420, 380, 340, 280],
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
        borderColor: '#6366f1',
        label: 'Faturamento (R$)'
      },
      agendamentos: {
        labels: ['9h', '10h', '11h', '12h', '13h', '14h', '15h', '16h', '17h', '18h'],
        data: [2, 3, 4, 5, 6, 7, 8, 7, 6, 4],
        backgroundColor: 'rgba(245, 158, 11, 0.1)',
        borderColor: '#f59e0b',
        label: 'Agendamentos'
      },
      clientes: {
        labels: ['9h', '10h', '11h', '12h', '13h', '14h', '15h', '16h', '17h', '18h'],
        data: [1, 2, 2, 3, 2, 4, 3, 2, 1, 1],
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        borderColor: '#10b981',
        label: 'Novos Clientes'
      }
    },
    semana: {
      faturamento: {
        labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
        data: [1850, 2100, 1950, 2200, 2400, 1800, 500],
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
        borderColor: '#6366f1',
        label: 'Faturamento (R$)'
      },
      agendamentos: {
        labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
        data: [23, 28, 25, 30, 32, 18, 5],
        backgroundColor: 'rgba(245, 158, 11, 0.1)',
        borderColor: '#f59e0b',
        label: 'Agendamentos'
      },
      clientes: {
        labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
        data: [8, 12, 10, 15, 18, 12, 2],
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        borderColor: '#10b981',
        label: 'Novos Clientes'
      }
    },
    mes: {
      faturamento: {
        labels: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4'],
        data: [12800, 13500, 13200, 12900],
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
        borderColor: '#6366f1',
        label: 'Faturamento (R$)'
      },
      agendamentos: {
        labels: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4'],
        data: [156, 165, 162, 197],
        backgroundColor: 'rgba(245, 158, 11, 0.1)',
        borderColor: '#f59e0b',
        label: 'Agendamentos'
      },
      clientes: {
        labels: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4'],
        data: [45, 52, 48, 55],
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        borderColor: '#10b981',
        label: 'Novos Clientes'
      }
    },
    ano: {
      faturamento: {
        labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
        data: [45200, 48600, 52400, 54800, 56200, 58400, 60200, 58800, 56400, 54200, 52800, 50800],
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
        borderColor: '#6366f1',
        label: 'Faturamento (R$)'
      },
      agendamentos: {
        labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
        data: [580, 620, 680, 720, 740, 780, 800, 780, 740, 700, 680, 660],
        backgroundColor: 'rgba(245, 158, 11, 0.1)',
        borderColor: '#f59e0b',
        label: 'Agendamentos'
      },
      clientes: {
        labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
        data: [180, 195, 210, 225, 235, 245, 255, 250, 240, 230, 220, 210],
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        borderColor: '#10b981',
        label: 'Novos Clientes'
      }
    }
  };

  const newData = periodData[currentPeriod][currentChartType];
  
  chartInstance.data.labels = newData.labels;
  chartInstance.data.datasets[0] = {
    ...chartInstance.data.datasets[0],
    data: newData.data,
    backgroundColor: newData.backgroundColor,
    borderColor: newData.borderColor,
    label: newData.label
  };

  chartInstance.update('active');
}

// ===== FEATURE TABS =====
function initializeFeatureTabs() {
  const tabs = document.querySelectorAll('.feature-tab');
  const categories = document.querySelectorAll('.feature-category');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetCategory = tab.dataset.category;

      // Remove active class from all tabs and categories
      tabs.forEach(t => t.classList.remove('active'));
      categories.forEach(c => c.classList.remove('active'));

      // Add active class to clicked tab and corresponding category
      tab.classList.add('active');
      const targetElement = document.querySelector(`[data-category="${targetCategory}"].feature-category`);
      if (targetElement) {
        targetElement.classList.add('active');
      }
    });
  });
}

// ===== PLANS TOGGLE =====
function initializePlansToggle() {
  const toggle = document.getElementById('pricingToggle');
  const monthlyAmounts = document.querySelectorAll('.amount.monthly');
  const yearlyAmounts = document.querySelectorAll('.amount.yearly');
  const yearlySavings = document.querySelectorAll('.plan-savings.yearly');

  if (!toggle) return;

  toggle.addEventListener('change', () => {
    pricingMode = toggle.checked ? 'yearly' : 'monthly';
    
    if (toggle.checked) {
      // Show yearly pricing
      monthlyAmounts.forEach(el => el.style.display = 'none');
      yearlyAmounts.forEach(el => el.style.display = 'inline');
      yearlySavings.forEach(el => el.style.display = 'block');
    } else {
      // Show monthly pricing
      monthlyAmounts.forEach(el => el.style.display = 'inline');
      yearlyAmounts.forEach(el => el.style.display = 'none');
      yearlySavings.forEach(el => el.style.display = 'none');
    }

    // Add animation to plan cards
    const plans = document.querySelectorAll('.plan');
    plans.forEach(plan => {
      plan.style.transform = 'scale(0.95)';
      setTimeout(() => {
        plan.style.transform = '';
      }, 200);
    });
  });
}

// ===== REVIEWS CAROUSEL =====
function initializeReviewsCarousel() {
  const track = document.getElementById('reviewsTrack');
  const prevBtn = document.getElementById('reviewPrev');
  const nextBtn = document.getElementById('reviewNext');
  const dotsContainer = document.getElementById('reviewsDots');
  
  if (!track) return;

  const reviews = track.children;
  const totalReviews = reviews.length;

  // Create dots
  for (let i = 0; i < totalReviews; i++) {
    const dot = document.createElement('div');
    dot.classList.add('review-dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToReview(i));
    dotsContainer.appendChild(dot);
  }

  const dots = document.querySelectorAll('.review-dot');

  function updateCarousel() {
    const offset = -currentReviewIndex * (400 + 32); // card width + gap
    track.style.transform = `translateX(${offset}px)`;
    
    // Update dots
    dots.forEach((dot, index) => {
      dot.classList.toggle('active', index === currentReviewIndex);
    });
  }

  function goToReview(index) {
    currentReviewIndex = index;
    updateCarousel();
    resetAutoScroll();
  }

  function nextReview() {
    currentReviewIndex = (currentReviewIndex + 1) % totalReviews;
    updateCarousel();
  }

  function prevReview() {
    currentReviewIndex = (currentReviewIndex - 1 + totalReviews) % totalReviews;
    updateCarousel();
  }

  function startAutoScroll() {
    reviewInterval = setInterval(nextReview, 5000);
  }

  function resetAutoScroll() {
    clearInterval(reviewInterval);
    startAutoScroll();
  }

  // Event listeners
  if (nextBtn) nextBtn.addEventListener('click', () => {
    nextReview();
    resetAutoScroll();
  });

  if (prevBtn) prevBtn.addEventListener('click', () => {
    prevReview();
    resetAutoScroll();
  });

  // Start auto-scroll
  startAutoScroll();

  // Pause on hover
  track.addEventListener('mouseenter', () => clearInterval(reviewInterval));
  track.addEventListener('mouseleave', startAutoScroll);
}

// ===== SUPPORT CHAT =====
function initializeSupportChat() {
  const chatFab = document.getElementById('chatFab');
  const chatWindow = document.getElementById('chatWindow');
  const chatClose = document.getElementById('chatClose');
  const chatInput = document.getElementById('chatInput');
  const chatSend = document.getElementById('chatSend');
  const chatBody = document.getElementById('chatBody');
  const chatNotification = document.getElementById('chatNotification');
  const quickActions = document.querySelectorAll('.quick-action');

  if (!chatFab || !chatWindow) return;

  let isOpen = false;
  let messageCount = 0;

  // Chat responses database
  const chatResponses = {
    demo: {
      question: "Ver demonstração",
      answer: "Ótima escolha! 🎯 Nossa demonstração mostra como o Barber+ pode transformar sua barbearia. Você pode:\n\n• Ver o dashboard em ação no topo da página\n• Explorar todas as funcionalidades na seção 'Recursos'\n• Conferir casos reais de sucesso\n\nGostaria de agendar uma demonstração personalizada? Posso conectar você com um especialista!"
    },
    pricing: {
      question: "Informações sobre preços",
      answer: "Nossos planos são super flexíveis! 💰\n\n📋 **Starter**: R$ 29/mês - Ideal para começar\n⭐ **Professional**: R$ 59/mês - Mais popular\n🚀 **Enterprise**: R$ 99/mês - Para grandes barbearias\n\n✅ Todos incluem 7 dias grátis\n✅ Sem taxa de setup\n✅ Cancele quando quiser\n✅ Desconto de 20% no plano anual\n\nQual plano faz mais sentido para sua barbearia?"
    },
    trial: {
      question: "Como funciona o teste grátis?",
      answer: "Super simples! 🎉\n\n1️⃣ **Cadastro rápido** - Sem cartão de crédito\n2️⃣ **7 dias completos** - Acesso total ao sistema\n3️⃣ **Suporte incluído** - Nossa equipe te ajuda\n4️⃣ **Migração gratuita** - Transferimos seus dados\n\nApós 7 dias, você escolhe se quer continuar. Sem compromisso, sem pegadinhas! Mais de 95% dos nossos clientes continuam após o teste. 😊"
    },
    migration: {
      question: "Migração de dados",
      answer: "Não se preocupe, cuidamos de tudo! 🔄\n\n✅ **Migração gratuita** de qualquer sistema\n✅ **Dados seguros** - Processo 100% seguro\n✅ **Zero downtime** - Sua barbearia não para\n✅ **Suporte dedicado** - Especialista te acompanha\n\nMigramos:\n• Lista de clientes\n• Histórico de agendamentos\n• Dados financeiros\n• Configurações personalizadas\n\nTempo médio: 24-48h. Quer começar?"
    },
    default: "Entendi! 🤔 Deixe-me conectar você com um especialista que pode te ajudar melhor. Enquanto isso, você pode:\n\n• Explorar nossa demonstração ao vivo\n• Ver casos de sucesso reais\n• Conferir nossos planos\n• Iniciar seu teste grátis\n\nO que te interessa mais?"
  };

  function openChat() {
    isOpen = true;
    chatWindow.classList.add('open');
    chatNotification.style.display = 'none';
    chatInput.focus();
  }

  function closeChat() {
    isOpen = false;
    chatWindow.classList.remove('open');
  }

  function addMessage(content, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('chat-message');
    if (isUser) messageDiv.classList.add('user');
    else messageDiv.classList.add('bot');

    const now = new Date();
    const timeString = now.toLocaleTimeString('pt-BR', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });

    if (isUser) {
      messageDiv.innerHTML = `
        <div class="message-content">
          <p>${content}</p>
          <div class="message-time">${timeString}</div>
        </div>
      `;
    } else {
      messageDiv.innerHTML = `
        <div class="message-avatar">
          <img src="https://i.pravatar.cc/120?img=25" alt="Suporte">
        </div>
        <div class="message-content">
          <p>${content}</p>
          <div class="message-time">${timeString}</div>
        </div>
      `;
    }

    chatBody.appendChild(messageDiv);
    chatBody.scrollTop = chatBody.scrollHeight;

    // Simulate typing delay for bot messages
    if (!isUser) {
      messageDiv.style.opacity = '0';
      messageDiv.style.transform = 'translateY(10px)';
      setTimeout(() => {
        messageDiv.style.opacity = '1';
        messageDiv.style.transform = 'translateY(0)';
        messageDiv.style.transition = 'all 0.3s ease';
      }, 500);
    }
  }

  function processMessage(message) {
    const lowerMessage = message.toLowerCase();
    
    // Simple keyword matching
    if (lowerMessage.includes('preço') || lowerMessage.includes('valor') || lowerMessage.includes('custo')) {
      return chatResponses.pricing.answer;
    } else if (lowerMessage.includes('demo') || lowerMessage.includes('demonstra')) {
      return chatResponses.demo.answer;
    } else if (lowerMessage.includes('teste') || lowerMessage.includes('grátis') || lowerMessage.includes('trial')) {
      return chatResponses.trial.answer;
    } else if (lowerMessage.includes('migra') || lowerMessage.includes('dados') || lowerMessage.includes('transfer')) {
      return chatResponses.migration.answer;
    } else if (lowerMessage.includes('olá') || lowerMessage.includes('oi') || lowerMessage.includes('hello')) {
      return "Olá! 👋 Que bom te ver por aqui! Sou a Ana do suporte Barber+. Como posso te ajudar hoje? Posso falar sobre nossos planos, demonstração ou qualquer dúvida sobre o sistema!";
    } else if (lowerMessage.includes('obrigad') || lowerMessage.includes('valeu')) {
      return "Por nada! 😊 Fico feliz em ajudar! Se precisar de mais alguma coisa, estarei aqui. Que tal começar seu teste grátis de 7 dias?";
    } else {
      return chatResponses.default;
    }
  }

  function sendMessage() {
    const message = chatInput.value.trim();
    if (!message) return;

    // Add user message
    addMessage(message, true);
    chatInput.value = '';

    // Simulate bot typing
    setTimeout(() => {
      const response = processMessage(message);
      addMessage(response);
    }, 1000);
  }

  // Event listeners
  chatFab.addEventListener('click', openChat);
  chatClose.addEventListener('click', closeChat);
  
  chatSend.addEventListener('click', sendMessage);
  
  chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  });

  // Quick actions
  quickActions.forEach(action => {
    action.addEventListener('click', () => {
      const actionType = action.dataset.action;
      const response = chatResponses[actionType];
      
      if (response) {
        addMessage(response.question, true);
        setTimeout(() => {
          addMessage(response.answer);
        }, 1000);
      }
    });
  });

  // Show notification after 5 seconds
  setTimeout(() => {
    if (!isOpen) {
      chatNotification.style.display = 'flex';
    }
  }, 5000);
}

// ===== WHATSAPP INTEGRATION =====
function initializeWhatsApp() {
  const whatsappFab = document.getElementById('whatsappFab');
  
  if (whatsappFab) {
    whatsappFab.addEventListener('click', () => {
      const message = encodeURIComponent('Olá! Gostaria de saber mais sobre o Barber+ para minha barbearia.');
      const whatsappUrl = `https://wa.me/5527997666427?text=${message}`; // Using your number
      window.open(whatsappUrl, '_blank');
    });
  }
}

// ===== UTILITY FUNCTIONS =====
function initializeCurrentYear() {
  const yearElement = document.getElementById('currentYear');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}

function initializeScrollAnimations() {
  // Intersection Observer for scroll animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Observe elements for animation
  const animatedElements = document.querySelectorAll('.feature-card, .kpi, .case-card, .plan, .review-card');
  animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}

// ===== PERFORMANCE OPTIMIZATIONS =====
// Debounce function for scroll events
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Lazy loading for images
function initializeLazyLoading() {
  const images = document.querySelectorAll('img[data-src]');
  
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.remove('lazy');
        imageObserver.unobserve(img);
      }
    });
  });

  images.forEach(img => imageObserver.observe(img));
}

// ===== ERROR HANDLING =====
window.addEventListener('error', (e) => {
  console.error('JavaScript Error:', e.error);
  // You could send this to an error tracking service
});

// ===== ANALYTICS TRACKING =====
function trackEvent(eventName, properties = {}) {
  // Placeholder for analytics tracking
  console.log('Event tracked:', eventName, properties);
  
  // Example: Google Analytics 4
  // gtag('event', eventName, properties);
  
  // Example: Facebook Pixel
  // fbq('track', eventName, properties);
}

// Track important interactions
document.addEventListener('click', (e) => {
  const target = e.target.closest('a, button');
  if (!target) return;

  const trackingData = {
    element: target.tagName.toLowerCase(),
    text: target.textContent.trim(),
    href: target.href || null,
    className: target.className
  };

  // Track CTA clicks
  if (target.classList.contains('btn') || target.classList.contains('plan-cta')) {
    trackEvent('cta_click', trackingData);
  }

  // Track navigation clicks
  if (target.closest('.menu')) {
    trackEvent('navigation_click', trackingData);
  }
});

// ===== SERVICE WORKER REGISTRATION =====
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(registration => {
        console.log('SW registered: ', registration);
      })
      .catch(registrationError => {
        console.log('SW registration failed: ', registrationError);
      });
  });
}