# SelfTracker

Проект построен на базе React native (без Expo) и TypeScript. Основной фокус: локальное хранение данных, аналитика и анимации.

Настройка окружения для разработки и запуска проекта: https://reactnative.dev/docs/set-up-your-environment

Требуется Node.js >= 20.19.4. Сервер и ключи API не нужны: все данные хранятся на устройстве.

# Как начать

## Установка зависимостей: npm, ruby/bundler, cocoaPods

```sh

npm install

bundle install

npm run pods

```

## Запустить metro-сервер в дев.режиме

```sh

npm start

```

Запуск со сбросом кэша Metro и watchman:

```sh

npm run start-clean

```

## Запуск проекта ios

```sh

npm run ios

```

Запуск на конкретном симуляторе:

```sh

npm run ios-se    # iPhone SE (3rd generation)

npm run ios-pro   # iPhone 16 Pro

```

Очистка нативной сборки iOS:

```sh

npm run ios-clean

```

## Запуск проекта android

```sh

npm run android

```

Очистка нативной сборки Android:

```sh

npm run android-clean

```

## Проверка кода

```sh

npm run typecheck

npm run lint

```

Unit-тесты утилит (Jest):

```sh

npm test

```

# О приложении

SelfTracker — ежедневный трекер эмоций и качества сна с историей и аналитикой.

Главный экран предлагает отметить настроение и качество сна. Запись можно сделать один раз в день: следующая станет доступна после полуночи.

Экран истории показывает список всех записей. По нажатию запись раскрывается и показывает отметку сна.

Экран аналитики показывает две круговые диаграммы: по настроению и по сну. У каждой свой фильтр по периоду: всё время, последние 365 дней или последние 30 дней.

Экран настроек позволяет очистить историю (с подтверждением) и добавить случайные тестовые записи, чтобы посмотреть историю и аналитику без ручного заполнения.

Данные сохраняются между запусками приложения.

## Используемый технический стек

### Хранение данных

async-storage

redux-persist

### Управление состоянием приложения

redux-toolkit

react-redux

### Навигация

react-navigation (bottom-tabs)

react-native-screens

### Анимация

react-native-reanimated

### Векторные иконки

react-native-svg

### Сплашскрин

react-native-bootsplash

### Графики

react-native-gifted-charts

### Интерфейс

react-native-safe-area-context

### Дополнительные инструменты

date-fns

lodash

### Качество кода

TypeScript

Jest

ESLint

Prettier

## Паттерны кода

[Изолированный слой данных](./src/store/slices/markListSlice.ts)

[Вынесение логики из компонентов](./src/components/AppPieChart.tsx)

[UI декомпозиция](./src/components/FocusableEmojiButton.tsx)

Unit-тесты утилит:

[Unit-тесты утилит](./src/utils/__tests__)

Применение паттернов react- /react native - оптимизации:

[Виртуализация](./src/screens/History.screen.tsx)

[Bынос анимации в worklet / Mемоизация](./src/components/MarkItemRow.tsx)

## Видео

### Home screen

https://github.com/user-attachments/assets/f5dec4ff-5f32-45f5-8bce-283e4104d078

### History screen

https://github.com/user-attachments/assets/279bb43c-5501-4fe8-a796-bbf444e2acea

### Analytics screen

https://github.com/user-attachments/assets/e7b391ec-33e1-4081-8786-b748dfe6e26c

### Settings screen

https://github.com/user-attachments/assets/10af503a-e219-499c-9c7f-46393ed35688
