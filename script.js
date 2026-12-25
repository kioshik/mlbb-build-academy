
const itemDatabase = {
  hunterStrike: {
    name: "Hunter Strike",
    role: "Физический урон и мобильность",
    purpose: "Помогает наносить физический урон и повышает мобильность при выполнении условий пассивного эффекта.",
    why: "Может быть полезен для героя, которому важно быстро перемещаться между атаками.",
    limitation: "Не решает проблему недостаточной защиты против сильного взрывного урона."
  },

  maleficRoar: {
    name: "Malefic Roar",
    role: "Пробивание физической защиты",
    purpose: "Предназначен для борьбы с противниками, которые собирают физическую защиту.",
    why: "Помогает физическому урону эффективнее проходить через броню.",
    limitation: "Против героев без существенной физической защиты его ценность может быть ниже."
  },

  bladeDespair: {
    name: "Blade of Despair",
    role: "Физическая атака",
    purpose: "Предмет для усиления физического урона.",
    why: "Подходит для сборок, ориентированных на быстрое устранение уязвимых целей.",
    limitation: "Сам по себе не обеспечивает дополнительную выживаемость."
  },

  toughBoots: {
    name: "Tough Boots",
    role: "Защита",
    purpose: "Обувь с защитными характеристиками, ориентированная на противодействие магическому урону и контролю.",
    why: "Может помочь против составов с опасными магическими атаками и эффектами контроля.",
    limitation: "Выбор обуви зависит от состава вражеской команды."
  },

  roseGold: {
    name: "Rose Gold Meteor",
    role: "Защита и выживаемость",
    purpose: "Сочетает наступательные характеристики с защитным эффектом.",
    why: "Может помочь пережить опасный магический взрывной урон.",
    limitation: "Не заменяет полноценную защиту от всех типов урона."
  },

  immortality: {
    name: "Immortality",
    role: "Выживаемость",
    purpose: "Даёт возможность вернуться в бой после смертельного урона при срабатывании эффекта.",
    why: "Может быть полезен в поздней стадии матча и важных командных сражениях.",
    limitation: "Возвращение в бой не гарантирует безопасность: противники могут ждать повторного появления."
  }
};

const builds = {
  fanny: {
    damage: {
      title: "Fanny — Damage Build",
      category: "Физический урон",
      difficulty: "Высокая",
      description: "Учебный пример сборки с акцентом на физический урон и пробивание защиты.",
      items: [
        "toughBoots",
        "hunterStrike",
        "maleficRoar",
        "bladeDespair",
        "roseGold",
        "immortality"
      ],
      note: "Пример для обучения. Не подтверждённый билд профессионального игрока."
    },

    balanced: {
      title: "Fanny — Balanced Build",
      category: "Баланс атаки и выживаемости",
      difficulty: "Высокая",
      description: "Учебная сборка, сочетающая наступательные предметы и защиту.",
      items: [
        "toughBoots",
        "hunterStrike",
        "roseGold",
        "maleficRoar",
        "bladeDespair",
        "immortality"
      ],
      note: "Пример для обучения. Порядок и актуальность предметов требуют проверки по текущему патчу."
    },

    survival: {
      title: "Fanny — Survival Build",
      category: "Выживаемость",
      difficulty: "Высокая",
      description: "Учебный вариант с дополнительным вниманием к выживаемости.",
      items: [
        "toughBoots",
        "roseGold",
        "hunterStrike",
        "immortality",
        "maleficRoar",
        "bladeDespair"
      ],
      note: "Пример для обучения. Не является подтверждённой профессиональной сборкой."
    }
  }
};

const heroSelect = document.getElementById("heroSelect");
const buildSelect = document.getElementById("buildSelect");
const buildInfo = document.getElementById("buildInfo");
const itemList = document.getElementById("itemList");
const itemDetails = document.getElementById("itemDetails");

let selectedItem = null;

function renderBuild() {
  const hero = heroSelect.value;
  const type = buildSelect.value;

  const build = builds[hero]?.[type];

  if (!build) return;

  selectedItem = null;

  buildInfo.innerHTML = `
    <h3>${build.title}</h3>
    <p>${build.description}</p>
    <p class="meta">Категория: ${build.category}</p>
    <p class="meta">Сложность героя: ${build.difficulty}</p>
    <p class="meta">${build.note}</p>
  `;

  itemList.innerHTML = "";

  build.items.forEach((itemId, index) => {
    const item = itemDatabase[itemId];

    const card = document.createElement("article");
    card.className = "item-card";

    const title = document.createElement("h3");
    title.textContent = `${index + 1}. ${item.name}`;

    const role = document.createElement("p");
    role.textContent = item.role;

    const button = document.createElement("button");
    button.textContent = "Подробнее";

    button.addEventListener("click", () => {
      showItem(itemId);
    });

    card.append(title, role, button);
    itemList.appendChild(card);
  });

  itemDetails.innerHTML = `
    <p>Выбери предмет, чтобы изучить его назначение.</p>
  `;
}

function showItem(itemId) {
  const item = itemDatabase[itemId];

  selectedItem = itemId;

  itemDetails.innerHTML = "";

  const title = document.createElement("h3");
  title.textContent = item.name;

  const role = document.createElement("p");
  role.textContent = "Назначение: " + item.role;

  const purpose = document.createElement("p");
  purpose.textContent = "Что делает: " + item.purpose;

  const why = document.createElement("p");
  why.textContent = "Почему выбирают: " + item.why;

  const limitation = document.createElement("p");
  limitation.textContent = "Ограничение: " + item.limitation;

  itemDetails.append(
    title,
    role,
    purpose,
    why,
    limitation
  );

  document.querySelectorAll(".item-card").forEach(card => {
    card.classList.remove("active");
  });

  const cards = [...document.querySelectorAll(".item-card")];
  const index = builds[heroSelect.value][buildSelect.value]
    .items.indexOf(itemId);

  cards[index]?.classList.add("active");
}

heroSelect.addEventListener("change", renderBuild);
buildSelect.addEventListener("change", renderBuild);

renderBuild();
