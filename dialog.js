const steps = [
  {
    "id": 1,
    "text": "Выберите, на каком этапе ваш проект. Получите список первых решений и памятку по смете.",
    "buttons": [
      {
        "text": "Разобрать свой проект",
        "action": "funnel:goto:2"
      },
      {
        "text": "Скачать памятку",
        "url": "./makarov-dizayn-tyumen.pdf"
      }
    ],
    "type": "welcome",
    "_position": {
      "x": 0,
      "y": 0
    }
  },
  {
    "id": 2,
    "text": "На каком этапе ремонт?",
    "buttons": [
      {
        "text": "Пока есть только план",
        "action": "funnel:goto:3"
      },
      {
        "text": "Уже выбрали планировку",
        "action": "funnel:goto:4"
      },
      {
        "text": "Работы уже идут",
        "action": "funnel:goto:5"
      }
    ],
    "type": "custom",
    "_position": {
      "x": 390,
      "y": 270
    }
  },
  {
    "id": 3,
    "text": "Укажите на плане стены, двери и окна. Отдельно запишите, что точно должно поместиться в каждой комнате.\n\nЧто обсудить с дизайнером?",
    "buttons": [
      {
        "text": "Планировку",
        "action": "funnel:goto:6"
      },
      {
        "text": "Смету",
        "action": "funnel:goto:7"
      },
      {
        "text": "Ремонт под ключ",
        "action": "funnel:goto:8"
      }
    ],
    "type": "custom",
    "_position": {
      "x": 780,
      "y": 540
    }
  },
  {
    "id": 4,
    "text": "Проверьте проходы, открывание дверей и расположение мебели по реальным размерам.\n\nЧто обсудить с дизайнером?",
    "buttons": [
      {
        "text": "Планировку",
        "action": "funnel:goto:6"
      },
      {
        "text": "Смету",
        "action": "funnel:goto:7"
      },
      {
        "text": "Ремонт под ключ",
        "action": "funnel:goto:8"
      }
    ],
    "type": "custom",
    "_position": {
      "x": 780,
      "y": 810
    }
  },
  {
    "id": 5,
    "text": "Сфотографируйте готовые участки и отделите решения, которые ещё можно менять, от уже выполненных работ.\n\nЧто обсудить с дизайнером?",
    "buttons": [
      {
        "text": "Планировку",
        "action": "funnel:goto:6"
      },
      {
        "text": "Смету",
        "action": "funnel:goto:7"
      },
      {
        "text": "Ремонт под ключ",
        "action": "funnel:goto:8"
      }
    ],
    "type": "custom",
    "_position": {
      "x": 780,
      "y": 1080
    }
  },
  {
    "id": 6,
    "text": "Соберите размеры мебели и список мест хранения. В памятке посмотрите раздел о составе проекта.",
    "buttons": [
      {
        "text": "Скачать PDF",
        "url": "./makarov-dizayn-tyumen.pdf"
      },
      {
        "text": "Написать Андрею",
        "url": "https://vk.com/makarov3dviz"
      },
      {
        "text": "Портфолио студии",
        "url": "https://dizain72.ru/portfolio"
      }
    ],
    "type": "custom",
    "_position": {
      "x": 780,
      "y": 1350
    }
  },
  {
    "id": 7,
    "text": "Попросите разделить работы и материалы. Отдельно отметьте позиции, для которых пока неизвестен объём.",
    "buttons": [
      {
        "text": "Скачать PDF",
        "url": "./makarov-dizayn-tyumen.pdf"
      },
      {
        "text": "Написать Андрею",
        "url": "https://vk.com/makarov3dviz"
      },
      {
        "text": "Портфолио студии",
        "url": "https://dizain72.ru/portfolio"
      }
    ],
    "type": "custom",
    "_position": {
      "x": 1170,
      "y": 1620
    }
  },
  {
    "id": 8,
    "text": "Подготовьте пожелания по срокам, фотографии и примеры отделки. Уточните, что входит в контроль работ.",
    "buttons": [
      {
        "text": "Скачать PDF",
        "url": "./makarov-dizayn-tyumen.pdf"
      },
      {
        "text": "Написать Андрею",
        "url": "https://vk.com/makarov3dviz"
      },
      {
        "text": "Портфолио студии",
        "url": "https://dizain72.ru/portfolio"
      }
    ],
    "type": "custom",
    "_position": {
      "x": 1170,
      "y": 1890
    }
  }
];
const dialog = document.querySelector('#dialog');
const heading = dialog.querySelector('h2');
const answers = dialog.querySelector('.answers');
const historyIds = [];

function showStep(id) {
  const block = steps.find(step => step.id === id);
  dialog.hidden = false;
  heading.textContent = block.text;
  dialog.querySelector('.progress').textContent = block.buttons.some(button => button.action)
    ? 'Ваш выбор' : 'Что можно сделать дальше';
  answers.replaceChildren();
  for (const choice of block.buttons) {
    const element = document.createElement(choice.url ? 'a' : 'button');
    element.textContent = choice.text;
    if (choice.url) {
      element.href = choice.url;
    } else {
      element.addEventListener('click', () => {
        historyIds.push(id);
        showStep(Number(choice.action.split(':').pop()));
      });
    }
    answers.append(element);
  }
  heading.focus({preventScroll:true});
  dialog.scrollIntoView({block:'start'});
}
function begin() {
  historyIds.length = 0;
  showStep(2);
}
document.querySelector('#begin').addEventListener('click', begin);
document.querySelector('#reset').addEventListener('click', begin);
document.querySelector('#back').addEventListener('click', () => {
  if (historyIds.length) {
    showStep(historyIds.pop());
  } else {
    dialog.hidden = true;
    if (location.hash === '#dialog') history.replaceState(null, '', location.pathname + location.search);
    document.querySelector('#begin').focus();
  }
});

// Open the first question directly when the visitor follows the quiz link.
function openLinkedQuiz() {
  if (location.hash === '#dialog' && dialog.hidden) begin();
}
window.addEventListener('hashchange', openLinkedQuiz);
openLinkedQuiz();
