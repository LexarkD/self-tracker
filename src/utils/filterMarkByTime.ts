import type { TimeFilterOptions } from '../components/AppPieChart';
import type { MarkEntryWithTimestamp } from '../store/slices/markListSlice';

export type FilterMarkTime = (
  selectedFilterOptions: TimeFilterOptions,
  markList: MarkEntryWithTimestamp[],
) => MarkEntryWithTimestamp[];

const DAYS_IN_PERIOD = { month: 30, year: 365 };

export const filterMarkByTime: FilterMarkTime = (
  selectedFilterOptions,
  markList,
) => {
  if (selectedFilterOptions === 'all') {
    return markList;
  }

  const nowDate = new Date();
  const startDate = new Date(nowDate);
  // NOTE Сегодняшний день уже входит в период, поэтому отнимаем на один день меньше
  const correctionCoefficient = 1;
  const timePeriod = DAYS_IN_PERIOD[selectedFilterOptions];
  // console.log(`nowDate.getDate: ${nowDate.getDate()}`);
  startDate.setDate(nowDate.getDate() - (timePeriod - correctionCoefficient));
  startDate.setHours(0, 0, 0, 0);
  const endDate = new Date(nowDate);
  endDate.setHours(23, 59, 59, 999);
  const startPeriod = startDate.getTime();
  const endPeriod = endDate.getTime();
  return markList.filter(
    ({ timestamp }) => timestamp >= startPeriod && timestamp <= endPeriod,
  );
};
