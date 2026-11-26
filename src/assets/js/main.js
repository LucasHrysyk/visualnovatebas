// Inicializa animações AOS
if (typeof AOS !== "undefined") {
  AOS.init({
    duration: 600,
    once: true,
    offset: 50
  });
}

// Dados da Prefeitura (Destaque no topo)
const logosPrefeitura = [
  {
    nome: "Logo Oficial Prefeitura",
    tag: "Principal Colorida",
    arquivo: "src/assets/img/prefeitura/NOVA_LOGO_PREFEITURA.png",
    fundoEscuro: false
  },
  {
    nome: "Logo Prefeitura Branca",
    tag: "Versão Monocromática Branca",
    arquivo: "src/assets/img/prefeitura/NOVA_LOGO_PREFEITURA_BRANCA.png",
    fundoEscuro: true
  },
  {
    nome: "Logo Prefeitura Vertical",
    tag: "Vertical Colorida",
    arquivo: "src/assets/img/prefeitura/NOVA_LOGO_PREFEITURA_VERTICAL.png",
    fundoEscuro: false
  },
  {
    nome: "Logo Prefeitura Vertical Branca",
    tag: "Vertical Branca",
    arquivo: "src/assets/img/prefeitura/NOVA_LOGO_PREFEITURA_VERTICAL_BRANCA.png",
    fundoEscuro: true
  },
  {
    nome: "Brasão Oficial",
    tag: "Brasão Colorido",
    arquivo: "src/assets/img/prefeitura/brasao.png",
    fundoEscuro: false
  },
  {
    nome: "Brasão Outline",
    tag: "Contorno / Traço",
    arquivo: "src/assets/img/prefeitura/brasao_ouline.png",
    fundoEscuro: true
  }
];

// Dados das Secretarias
const secretariasData = [
  {
    id: "assistencia",
    titulo: "Secretaria de Assistência Social",
    icone: "ri-hand-heart-line",
    logos: [
      {
        nome: "Logo Assistência Social",
        tag: "Versão Padrão",
        arquivo: "src/assets/img/assistencia/logo_asistencia.png",
        fundoEscuro: true
      },
      {
        nome: "Logo Assistência Social V3",
        tag: "Versão Alternativa V3",
        arquivo: "src/assets/img/assistencia/logo_asistenciaV3.png",
        fundoEscuro: false
      }
    ]
  },
  {
    id: "cultura",
    titulo: "Secretaria de Cultura e Turismo",
    icone: "ri-palette-line",
    logos: [
      {
        nome: "Logo Cultura e Turismo (Colorida)",
        tag: "Versão V3 Colorida",
        arquivo: "src/assets/img/cultura/logo cctur-v3-COLO.png",
        fundoEscuro: true
      },
      {
        nome: "Logo Cultura e Turismo (Azul Petróleo)",
        tag: "Versão V2 Azul Petróleo",
        arquivo: "src/assets/img/cultura/logo cctur-v2-azul-petrolio.png",
        fundoEscuro: false
      },
      {
        nome: "Logo Cultura e Turismo (Branca)",
        tag: "Versão V2 Branca",
        arquivo: "src/assets/img/cultura/logo cctur-v2_branca.png",
        fundoEscuro: true
      }
    ]
  },
  {
    id: "desenvolvimentoRural",
    titulo: "Secretaria de Desenvolvimento Rural",
    icone: "ri-plant-line",
    logos: [
      {
        nome: "Logo Agricultura (Padrão)",
        tag: "Versão Principal",
        arquivo: "src/assets/img/desenvolvimentoRural/nova_logo_agricultura.png",
        fundoEscuro: true
      },
      {
        nome: "Logo Agricultura (Azul)",
        tag: "Versão Monocromática Azul",
        arquivo: "src/assets/img/desenvolvimentoRural/nova_logo_agricultura_azul.png",
        fundoEscuro: false
      }
    ]
  },
  {
    id: "educacao",
    titulo: "Secretaria de Educação e Esporte",
    icone: "ri-book-open-line",
    logos: [
      {
        nome: "Logo Educação (Azul)",
        tag: "Versão Principal Azul",
        arquivo: "src/assets/img/educacao/logo_nova_educação_azul.png",
        fundoEscuro: false
      },
      {
        nome: "Logo Educação (Branca)",
        tag: "Versão Branca",
        arquivo: "src/assets/img/educacao/logo_nova_educação_BRANCA.png",
        fundoEscuro: true
      }
    ]
  },
  {
    id: "fazenda",
    titulo: "Secretaria da Fazenda",
    icone: "ri-bank-line",
    logos: [
      {
        nome: "Brasão Secretaria da Fazenda",
        tag: "Oficial",
        arquivo: "src/assets/img/fazenda/LOGO_BRASÃO_SECRETARIA_fazenda.png",
        fundoEscuro: false
      }
    ]
  },
  {
    id: "gestao",
    titulo: "Secretaria de Gestão",
    icone: "ri-briefcase-4-line",
    logos: [
      {
        nome: "Brasão Secretaria de Gestão",
        tag: "Oficial",
        arquivo: "src/assets/img/gestao/LOGO_BRASÃO_SECRETARIA_GESTÃO.png",
        fundoEscuro: false
      }
    ]
  },
  {
    id: "infraestrutura",
    titulo: "Secretaria de Infraestrutura",
    icone: "ri-tools-line",
    logos: [
      {
        nome: "Logo Pátio (Verde)",
        tag: "Versão Verde",
        arquivo: "src/assets/img/infraetrutura/logo_patio_verde.png",
        fundoEscuro: false
      },
      {
        nome: "Logo Pátio (Amarela)",
        tag: "Versão Amarela",
        arquivo: "src/assets/img/infraetrutura/logo_patio_amarela.png",
        fundoEscuro: false
      },
      {
        nome: "Logo Pátio (Branca)",
        tag: "Versão Branca",
        arquivo: "src/assets/img/infraetrutura/logo_patio_branca.png",
        fundoEscuro: true
      }
    ]
  },
  {
    id: "licitacao",
    titulo: "Departamento de Licitação",
    icone: "ri-file-list-3-line",
    logos: [
      {
        nome: "Brasão Secretaria de Licitação",
        tag: "Oficial",
        arquivo: "src/assets/img/licitacao/LOGO_BRASÃO_SECRETARIA_LICITAÇÃO.png",
        fundoEscuro: false
      }
    ]
  },
  {
    id: "meioAmbiente",
    titulo: "Secretaria de Meio Ambiente",
    icone: "ri-leaf-line",
    logos: [
      {
        nome: "Logo Meio Ambiente (Colorida)",
        tag: "Principal Colorida",
        arquivo: "src/assets/img/meioAmbiente/logo_meio ambiente_colorida.png",
        fundoEscuro: false
      },
      {
        nome: "Logo Meio Ambiente (Transparente)",
        tag: "Versão Transparente",
        arquivo: "src/assets/img/meioAmbiente/logo_meio ambiente_tranparente.png",
        fundoEscuro: true
      }
    ]
  },
  {
    id: "mulher",
    titulo: "Secretaria da Mulher",
    icone: "ri-women-line",
    logos: [
      {
        nome: "Logo Secretaria da Mulher (Colorida)",
        tag: "Principal Colorida",
        arquivo: "src/assets/img/mulher/LOGO_SECRETARIA_DA_MULHER_COLORIDA.png",
        fundoEscuro: false
      },
      {
        nome: "Logo Secretaria da Mulher (Padrão)",
        tag: "Versão Alternativa",
        arquivo: "src/assets/img/mulher/LOGO_SECRETARIA_DA_MULHER.png",
        fundoEscuro: true
      }
    ]
  },
  {
    id: "saude",
    titulo: "Secretaria de Saúde",
    icone: "ri-heart-pulse-line",
    logos: [
      {
        nome: "Logo Saúde (Azul)",
        tag: "Principal Azul",
        arquivo: "src/assets/img/saude/logo_nova_saúde-azul.png",
        fundoEscuro: false
      },
      {
        nome: "Logo Saúde (Branca)",
        tag: "Versão Branca",
        arquivo: "src/assets/img/saude/logo_nova_saúde_branca.png",
        fundoEscuro: true
      }
    ]
  },
  {
    id: "urbanismo",
    titulo: "Secretaria de Urbanismo e Obras",
    icone: "ri-building-2-line",
    logos: [
      {
        nome: "Logo Secretaria de Obras (Padrão)",
        tag: "Principal",
        arquivo: "src/assets/img/urbanismo/logo_secretaria_obras.png",
        fundoEscuro: false
      },
      {
        nome: "Logo Secretaria de Obras (Branca)",
        tag: "Versão Branca",
        arquivo: "src/assets/img/urbanismo/logo_secretaria_obras_branca.png",
        fundoEscuro: true
      }
    ]
  }
];

// Função auxiliar para gerar o HTML de cada card
function criarCardLogo(item) {
  const nomeArquivoDownload = item.arquivo.split("/").pop();
  const classeFundo = item.fundoEscuro ? "is-white-logo" : "";

  return `
    <article class="logo__card">
      <div class="logo__preview ${classeFundo}">
        <img src="${encodeURI(item.arquivo)}" alt="${item.nome}" loading="lazy">
      </div>
      <div class="logo__info">
        <div>
          <h3 class="logo__name">${item.nome}</h3>
          <span class="logo__tag">${item.tag}</span>
        </div>
        <div class="logo__actions">
          <a href="${encodeURI(item.arquivo)}" download="${nomeArquivoDownload}" class="btn__download">
            <i class="ri-download-2-line"></i> Baixar PNG
          </a>
        </div>
      </div>
    </article>
  `;
}

// Renderiza as logos da Prefeitura no topo
function renderPrefeitura() {
  const grid = document.getElementById("prefeitura-grid");
  if (!grid) return;
  grid.innerHTML = logosPrefeitura.map(criarCardLogo).join("");
}

// Renderiza os botões de filtro e as seções de cada Secretaria
function renderSecretarias() {
  const filterContainer = document.getElementById("filter-buttons");
  const container = document.getElementById("secretarias-container");
  if (!filterContainer || !container) return;

  secretariasData.forEach((sec) => {
    // Cria botão de filtro
    const btn = document.createElement("button");
    btn.className = "filter__btn";
    btn.dataset.filter = sec.id;
    btn.textContent = sec.titulo.replace("Secretaria de ", "").replace("Secretaria da ", "").replace("Departamento de ", "");
    filterContainer.appendChild(btn);

    // Cria bloco da secretaria
    const group = document.createElement("div");
    group.className = "secretaria__group";
    group.dataset.category = sec.id;
    group.setAttribute("data-aos", "fade-up");

    group.innerHTML = `
      <h3 class="secretaria__title">
        <i class="${sec.icone}"></i>
        ${sec.titulo}
      </h3>
      <div class="logos__grid">
        ${sec.logos.map(criarCardLogo).join("")}
      </div>
    `;

    container.appendChild(group);
  });

  // Eventos de clique nos filtros
  const buttons = filterContainer.querySelectorAll(".filter__btn");
  const groups = container.querySelectorAll(".secretaria__group");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      button.classList.add("active");

      const filter = button.dataset.filter;

      groups.forEach((group) => {
        if (filter === "all" || group.dataset.category === filter) {
          group.classList.remove("hidden");
        } else {
          group.classList.add("hidden");
        }
      });
    });
  });
}

// Alternar fundo escuro em todos os cards
const bgToggle = document.getElementById("bg-toggle");
if (bgToggle) {
  bgToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-previews");
    bgToggle.classList.toggle("active");
    const isDark = document.body.classList.contains("dark-previews");
    bgToggle.innerHTML = isDark
      ? '<i class="ri-sun-line"></i><span>Fundo Claro</span>'
      : '<i class="ri-contrast-2-line"></i><span>Fundo Escuro</span>';
  });
}

// Inicialização
document.addEventListener("DOMContentLoaded", () => {
  renderPrefeitura();
  renderSecretarias();
});