import React from 'react';

type ProgressBarPropsWithPercent = {
  percent: number | string;
};

type ProgressBarPropsWithValue = {
  value: number;
  maxValue: number;
  minValue: number;
};
type ProgressBarProps = (ProgressBarPropsWithPercent | ProgressBarPropsWithValue) &
  React.DelHTMLAttributes<
    React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement>
  >;

const ProgressBar = (props: ProgressBarProps) => {
  let percent: number;
  if ('percent' in props) {
    percent = Number(props.percent);
  } else {
    percent = (props.value / props.maxValue) * 100;
  }
  return (
    <div className='progress w-100'>
      <div
        className='progress-bar'
        style={{ width: `${percent}%` }}
        role='progressbar'
        aria-valuenow={0}
        aria-valuemin={0}
        aria-valuemax={100}
      ></div>
    </div>
  );
};

export default ProgressBar;
