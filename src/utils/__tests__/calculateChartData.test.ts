import { calculateChartData } from '../calculateChartData.ts';
import type {
  MarkEntryWithTimestamp,
  MoodType,
  SleepType,
} from '../../store/slices/markListSlice.ts';
import { theme } from '../../constants/theme.ts';

const colors = theme.COLOR_CONFIG_EMOJI;

const createMark = (
  moodMark: MoodType,
  sleepMark: SleepType,
): MarkEntryWithTimestamp => ({
  moodMark,
  sleepMark,
  timestamp: 0,
});

describe('calculateChartData', () => {
  describe('порядок и количество отметок определено в MARK_OPTIONS', () => {
    const marks = [
      createMark('awful', 'sleepy'),
      createMark('great', 'fresh'),
      createMark('sad', 'norm'),
      createMark('neutral', 'fresh'),
      createMark('happy', 'fresh'),
    ];

    test('правильный порядок для moodMark', () => {
      expect(calculateChartData(marks, 'moodMark')).toMatchObject([
        { description: 'great' },
        { description: 'happy' },
        { description: 'neutral' },
        { description: 'sad' },
        { description: 'awful' },
      ]);
    });

    test('правильный порядок для sleepMark', () => {
      expect(calculateChartData(marks, 'sleepMark')).toMatchObject([
        { description: 'fresh' },
        { description: 'norm' },
        { description: 'sleepy' },
      ]);
    });
  });

  describe('считает количество и проценты', () => {
    const marks = [
      createMark('great', 'fresh'),
      createMark('great', 'fresh'),
      createMark('happy', 'norm'),
      createMark('sad', 'fresh'),
    ];

    test('считает количество и процент для ключа moodMark', () => {
      expect(calculateChartData(marks, 'moodMark')).toMatchObject([
        { description: 'great', value: 2, percent: 50 },
        { description: 'happy', value: 1, percent: 25 },
        { description: 'neutral', value: 0, percent: 0 },
        { description: 'sad', value: 1, percent: 25 },
        { description: 'awful', value: 0, percent: 0 },
      ]);
    });

    test('считает количество и процент для ключа sleepMark', () => {
      expect(calculateChartData(marks, 'sleepMark')).toMatchObject([
        { description: 'fresh', value: 3, percent: 75 },
        { description: 'norm', value: 1, percent: 25 },
        { description: 'sleepy', value: 0, percent: 0 },
      ]);
    });
  });

  describe('Возвращает нули, если история пустая', () => {
    test('возвращает все отметки с нулями для ключа moodMark, если marks пуст', () => {
      expect(calculateChartData([], 'moodMark')).toMatchObject([
        { description: 'great', value: 0, percent: 0 },
        { description: 'happy', value: 0, percent: 0 },
        { description: 'neutral', value: 0, percent: 0 },
        { description: 'sad', value: 0, percent: 0 },
        { description: 'awful', value: 0, percent: 0 },
      ]);
    });

    test('возвращает все отметки с нулями для ключа sleepMark, если marks пуст', () => {
      expect(calculateChartData([], 'sleepMark')).toMatchObject([
        { description: 'fresh', value: 0, percent: 0 },
        { description: 'norm', value: 0, percent: 0 },
        { description: 'sleepy', value: 0, percent: 0 },
      ]);
    });
  });

  test('Не округляет дробный процент', () => {
    const marks = [
      createMark('great', 'fresh'),
      createMark('happy', 'fresh'),
      createMark('happy', 'fresh'),
    ];
    const result = calculateChartData(marks, 'moodMark');

    expect(result[0].percent).toBeCloseTo(33.33); // great
    expect(result[1].percent).toBeCloseTo(66.67); // happy
  });

  describe('берёт цвет из темы', () => {
    test('берёт цвет из темы для каждой отметки moodMark', () => {
      expect(calculateChartData([], 'moodMark')).toMatchObject([
        { description: 'great', color: colors.great },
        { description: 'happy', color: colors.happy },
        { description: 'neutral', color: colors.neutral },
        { description: 'sad', color: colors.sad },
        { description: 'awful', color: colors.awful },
      ]);
    });

    test('берёт цвет из темы для каждой отметки sleepMark', () => {
      expect(calculateChartData([], 'sleepMark')).toMatchObject([
        { description: 'fresh', color: colors.fresh },
        { description: 'norm', color: colors.norm },
        { description: 'sleepy', color: colors.sleepy },
      ]);
    });
  });
});

// calculateChartData возвращает объекта с структурой:
//   const chartData = [
//   {
//     "value": 0
//     "color": "rgb(96, 178, 85)",
//     "description": "great",
//     "percent": 0,
//   },
//   {
//     "value": 3,
//     "color": "rgba(178,214,28,1)",
//     "description": "happy",
//     "percent": 33,3333333(3),
//   },
//   {
//     "value": 0,
//     "color": "rgba(239,221,7,1)",
//     "description": "neutral",
//     "percent": 0,
//   },
//   {
//     "value": 3,
//     "color": "rgb(245, 156, 47)",
//     "description": "sad",
//     "percent": 33,3333333(3),
//   },
//   {
//     "value": 3,
//     "color": "rgb(240, 105, 1)",
//     "description": "awful",
//     "percent": 33,3333333(3),
//   }
// ]
