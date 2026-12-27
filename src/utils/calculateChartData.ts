import {
  MoodType,
  SleepType,
  MARK_OPTIONS,
} from '../store/slices/markListSlice.ts';
import type { MarkEntryWithTimestamp } from '../store/slices/markListSlice.ts';
import { theme } from '../constants/theme.ts';

export type ChartItem = {
  value: number;
  color: string;
  description: MoodType | SleepType;
  percent: number;
};

type ValidKeyType = 'moodMark' | 'sleepMark';

type CalculateDataType = (
  marks: MarkEntryWithTimestamp[],
  keyMark: ValidKeyType,
) => ChartItem[];

export const calculateChartData: CalculateDataType = (marks, keyMark) => {
  // NOTE: Отделяет нужные отметки, взависимости от выбранного ключа KeyOption
  const extractedMarkValues = marks.map(mark => mark[keyMark]);

  // NOTE: Считает общее количество отметок для выбранной опции
  const countMarks = extractedMarkValues.reduce<Record<string, number>>(
    (acc, mark) => {
      acc[mark] = (acc[mark] || 0) + 1;
      return acc;
    },
    {},
  );

  //  NOTE: Функция считает процент определенных отметок от общего количества
  const calculateMarkPercent = (count = 0) => {
    const totalMarkValues = extractedMarkValues.length;
    if (totalMarkValues === 0) return 0;
    const percent = (count * 100) / totalMarkValues;
    return percent;
  };

  // NOTE: Динамически собирает объект для статистики, взависимости от того, какая опция выбрана
  const currentMarks = MARK_OPTIONS[keyMark];

  const chartData = currentMarks.map(mark => {
    const value = countMarks[mark] || 0;

    return {
      value,
      color: theme.COLOR_CONFIG_EMOJI[mark],
      description: mark,
      percent: calculateMarkPercent(value),
    };
  });

  return chartData;
};
