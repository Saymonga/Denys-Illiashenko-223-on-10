Практична робота №10
CI + Deployment in Node.js
Виконані вправи
10.1 ENV CONFIG
10.2 GITHUB ACTIONS
10.3 PRODUCTION HARDENING
Запуск рішень
10.1 ENV CONFIG

Запуск сервера:

node env_config.js

Запуск із змінною середовища:

set PORT=5000 && node env_config.js
10.2 GITHUB ACTIONS

Файл workflow:

.github/workflows/autograde.yml
10.3 PRODUCTION HARDENING

Запуск сервера:

node production_hardening.js

Запуск із змінною середовища:

set PORT=5000 && node production_hardening.js
Команди перевірки
10.1
eu-node-basics verify 31 env_config.js
10.2
eu-node-basics verify 33 .github/workflows/autograde.yml
10.3
eu-node-basics verify 35 production_hardening.js
Структура проєкту
prak10/
│
├── env_config.js
├── production_hardening.js
├── package.json
├── README.md
└── .github/
    └── workflows/
        └── autograde.yml
Скріншот
<img width="762" height="267" alt="image" src="https://github.com/user-attachments/assets/124148f7-9c89-4ab9-b8d8-18e2239310ac" />
