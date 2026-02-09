import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

type SeedQuestion = {
  subject: "informatics" | "physics";
  topic: string;
  difficulty: "easy" | "medium" | "hard";
  text: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation?: string;
};

const questions: SeedQuestion[] = [
  {
    subject: "informatics",
    topic: "Алгоритмы",
    difficulty: "easy",
    text: "Что такое алгоритм?",
    options: [
      "Последовательность действий для решения задачи",
      "Тип компьютерной игры",
      "Случайный набор команд",
      "Название языка программирования"
    ],
    correctIndex: 0,
    explanation: "Алгоритм — это точное описание шагов для решения задачи."
  },
  {
    subject: "informatics",
    topic: "Сети",
    difficulty: "easy",
    text: "Что обозначает аббревиатура HTTP?",
    options: [
      "HyperText Transfer Protocol",
      "High Transfer Text Protocol",
      "Hyperlink Transport Path",
      "Host Text Transfer Protocol"
    ],
    correctIndex: 0
  },
  {
    subject: "informatics",
    topic: "Данные",
    difficulty: "easy",
    text: "Какой тип данных хранит целые числа?",
    options: ["Integer", "String", "Boolean", "Array"],
    correctIndex: 0
  },
  {
    subject: "informatics",
    topic: "Операционные системы",
    difficulty: "easy",
    text: "Что делает операционная система?",
    options: [
      "Управляет ресурсами компьютера",
      "Печатает документы",
      "Создает сайты",
      "Заменяет процессор"
    ],
    correctIndex: 0
  },
  {
    subject: "informatics",
    topic: "Базы данных",
    difficulty: "medium",
    text: "Что такое первичный ключ в таблице?",
    options: [
      "Уникальный идентификатор записи",
      "Любой текстовый столбец",
      "Последний столбец таблицы",
      "Столбец с датой"
    ],
    correctIndex: 0,
    explanation: "Первичный ключ однозначно определяет запись в таблице."
  },
  {
    subject: "informatics",
    topic: "Программирование",
    difficulty: "medium",
    text: "Что делает цикл for?",
    options: [
      "Повторяет блок кода заданное число раз",
      "Завершает программу",
      "Создает новый файл",
      "Удаляет переменную"
    ],
    correctIndex: 0
  },
  {
    subject: "informatics",
    topic: "Безопасность",
    difficulty: "easy",
    text: "Что такое пароль?",
    options: [
      "Секретная комбинация для доступа",
      "Тип устройства ввода",
      "Файл с вирусом",
      "Протокол передачи"
    ],
    correctIndex: 0
  },
  {
    subject: "informatics",
    topic: "Логика",
    difficulty: "medium",
    text: "Результат логического выражения AND, если оба операнда истинны?",
    options: ["Истина", "Ложь", "Не определено", "Ошибка"],
    correctIndex: 0
  },
  {
    subject: "informatics",
    topic: "Интернет",
    difficulty: "easy",
    text: "Что такое URL?",
    options: [
      "Адрес ресурса в интернете",
      "Название браузера",
      "Тип кабеля",
      "Код ошибки"
    ],
    correctIndex: 0
  },
  {
    subject: "informatics",
    topic: "Программирование",
    difficulty: "medium",
    text: "Как называется ошибка, когда программа завершилась неожиданно?",
    options: ["Сбой", "Успех", "Итерация", "Компиляция"],
    correctIndex: 0
  },
  {
    subject: "informatics",
    topic: "Алгоритмы",
    difficulty: "hard",
    text: "Какую сложность имеет бинарный поиск?",
    options: ["O(log n)", "O(n)", "O(n^2)", "O(1)"],
    correctIndex: 0,
    explanation: "Бинарный поиск делит массив пополам на каждом шаге."
  },
  {
    subject: "informatics",
    topic: "Память",
    difficulty: "medium",
    text: "Что хранится в оперативной памяти?",
    options: [
      "Данные и программы во время работы",
      "Только системные файлы",
      "Данные на годы",
      "Сигнал Wi-Fi"
    ],
    correctIndex: 0
  },
  {
    subject: "informatics",
    topic: "Код",
    difficulty: "easy",
    text: "Что такое переменная в программировании?",
    options: [
      "Именованная область памяти",
      "Физический кабель",
      "Список пользователей",
      "Система команд"
    ],
    correctIndex: 0
  },
  {
    subject: "informatics",
    topic: "Код",
    difficulty: "medium",
    text: "Какой оператор сравнивает равенство в большинстве языков?",
    options: ["==", "=", "++", "=>"],
    correctIndex: 0
  },
  {
    subject: "informatics",
    topic: "Базы данных",
    difficulty: "medium",
    text: "SQL используется для...",
    options: [
      "Запросов к базе данных",
      "Рисования графики",
      "Управления видеокартой",
      "Сжатия файлов"
    ],
    correctIndex: 0
  },
  {
    subject: "informatics",
    topic: "Алгоритмы",
    difficulty: "hard",
    text: "Что такое рекурсия?",
    options: [
      "Функция вызывает саму себя",
      "Программа завершается",
      "Набор констант",
      "Процесс компиляции"
    ],
    correctIndex: 0
  },
  {
    subject: "informatics",
    topic: "Сети",
    difficulty: "medium",
    text: "Что делает DNS?",
    options: [
      "Преобразует доменные имена в IP",
      "Сжимает трафик",
      "Шифрует файлы",
      "Создает пароли"
    ],
    correctIndex: 0
  },
  {
    subject: "informatics",
    topic: "Интернет",
    difficulty: "easy",
    text: "Как называется программа для просмотра веб-страниц?",
    options: ["Браузер", "Редактор", "Компилятор", "Драйвер"],
    correctIndex: 0
  },
  {
    subject: "informatics",
    topic: "Безопасность",
    difficulty: "medium",
    text: "Что такое двухфакторная аутентификация?",
    options: [
      "Использование двух способов подтверждения",
      "Смена пароля каждую неделю",
      "Один пароль на всех",
      "Вход без пароля"
    ],
    correctIndex: 0
  },
  {
    subject: "informatics",
    topic: "Аппаратное обеспечение",
    difficulty: "easy",
    text: "Какое устройство отвечает за вычисления?",
    options: ["Процессор", "Монитор", "Клавиатура", "Колонки"],
    correctIndex: 0
  },
  {
    subject: "physics",
    topic: "Кинематика",
    difficulty: "easy",
    text: "Единица измерения скорости в СИ?",
    options: ["м/с", "км", "Н", "Дж"],
    correctIndex: 0
  },
  {
    subject: "physics",
    topic: "Динамика",
    difficulty: "easy",
    text: "Второй закон Ньютона: F = ?",
    options: ["m * a", "m / a", "a / m", "m + a"],
    correctIndex: 0
  },
  {
    subject: "physics",
    topic: "Электричество",
    difficulty: "easy",
    text: "Единица измерения силы тока?",
    options: ["Ампер", "Вольт", "Ом", "Ватт"],
    correctIndex: 0
  },
  {
    subject: "physics",
    topic: "Оптика",
    difficulty: "medium",
    text: "Как называется явление отклонения света на границе сред?",
    options: ["Преломление", "Интерференция", "Дифракция", "Отражение"],
    correctIndex: 0
  },
  {
    subject: "physics",
    topic: "Термодинамика",
    difficulty: "easy",
    text: "Единица измерения температуры в СИ?",
    options: ["Кельвин", "Цельсий", "Фаренгейт", "Паскаль"],
    correctIndex: 0
  },
  {
    subject: "physics",
    topic: "Энергия",
    difficulty: "medium",
    text: "Какой формулой выражается кинетическая энергия?",
    options: ["mv^2/2", "mgh", "F*s", "qU"],
    correctIndex: 0
  },
  {
    subject: "physics",
    topic: "Гравитация",
    difficulty: "easy",
    text: "Ускорение свободного падения на Земле приблизительно?",
    options: ["9.8 м/с²", "1 м/с²", "98 м/с²", "0.98 м/с²"],
    correctIndex: 0
  },
  {
    subject: "physics",
    topic: "Электричество",
    difficulty: "medium",
    text: "Закон Ома: I = ?",
    options: ["U / R", "R / U", "U * R", "U + R"],
    correctIndex: 0
  },
  {
    subject: "physics",
    topic: "Колебания",
    difficulty: "medium",
    text: "Как называется количество колебаний в секунду?",
    options: ["Частота", "Амплитуда", "Период", "Фаза"],
    correctIndex: 0
  },
  {
    subject: "physics",
    topic: "Оптика",
    difficulty: "easy",
    text: "Какое явление описывает зеркало?",
    options: ["Отражение", "Поглощение", "Поляризация", "Дифракция"],
    correctIndex: 0
  },
  {
    subject: "physics",
    topic: "Энергия",
    difficulty: "medium",
    text: "Единица измерения энергии в СИ?",
    options: ["Джоуль", "Ватт", "Ньютон", "Кулон"],
    correctIndex: 0
  },
  {
    subject: "physics",
    topic: "Механика",
    difficulty: "hard",
    text: "Импульс тела равен?",
    options: ["m * v", "m / v", "v / m", "m * g"],
    correctIndex: 0
  },
  {
    subject: "physics",
    topic: "Электричество",
    difficulty: "hard",
    text: "Как называется единица электрического сопротивления?",
    options: ["Ом", "Вольт", "Ампер", "Тесла"],
    correctIndex: 0
  },
  {
    subject: "physics",
    topic: "Термодинамика",
    difficulty: "medium",
    text: "Что такое внутренняя энергия?",
    options: [
      "Сумма энергий микродвижений частиц",
      "Энергия движения тела целиком",
      "Энергия электрического поля",
      "Энергия фотона"
    ],
    correctIndex: 0
  },
  {
    subject: "physics",
    topic: "Кинематика",
    difficulty: "easy",
    text: "Что показывает график пути от времени?",
    options: [
      "Как меняется расстояние",
      "Силу трения",
      "Электрический ток",
      "Температуру"
    ],
    correctIndex: 0
  },
  {
    subject: "physics",
    topic: "Электричество",
    difficulty: "medium",
    text: "Как называется устройство для измерения силы тока?",
    options: ["Амперметр", "Вольтметр", "Термометр", "Барометр"],
    correctIndex: 0
  },
  {
    subject: "physics",
    topic: "Астрономия",
    difficulty: "easy",
    text: "Как называется наша звезда?",
    options: ["Солнце", "Полярная", "Сириус", "Вега"],
    correctIndex: 0
  },
  {
    subject: "physics",
    topic: "Динамика",
    difficulty: "hard",
    text: "Первый закон Ньютона описывает?",
    options: [
      "Закон инерции",
      "Связь силы и ускорения",
      "Взаимодействие тел",
      "Закон сохранения энергии"
    ],
    correctIndex: 0
  },
  {
    subject: "physics",
    topic: "Волны",
    difficulty: "medium",
    text: "Как называется расстояние между одинаковыми фазами волны?",
    options: ["Длина волны", "Амплитуда", "Период", "Частота"],
    correctIndex: 0
  },
  {
    subject: "physics",
    topic: "Атомная физика",
    difficulty: "hard",
    text: "Что входит в состав ядра атома?",
    options: ["Протоны и нейтроны", "Электроны", "Фотоны", "Кварки"],
    correctIndex: 0
  }
];

async function main() {
  await prisma.gameResult.deleteMany();
  await prisma.question.deleteMany();

  await prisma.question.createMany({
    data: questions.map((question) => ({
      ...question,
      options: JSON.stringify(question.options)
    }))
  });

  console.log(`Seeded ${questions.length} questions`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
