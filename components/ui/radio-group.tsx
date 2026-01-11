"use client"
import * as RadioGroup from "@radix-ui/react-radio-group";

type Option = {
  label: string;
  value: string;
};

type Props = {
  value: string;
  onChange: (value: string) => void;
  options: Option[];
  name?: string;
};

const CustomRadioGroup = ({ value, onChange, options, name }: Props) => {
  return (
    <RadioGroup.Root
      className="flex gap-3"
      value={value}
      onValueChange={onChange}
      name={name}
    >
      {options.map((option) => (
        <label
          key={option.value}
          className="flex items-center gap-3 cursor-pointer"
        >
          <RadioGroup.Item
            value={option.value}
            className="h-4 w-4 rounded-full border border-slate-900 dark:border-slate-400 shadow flex items-center justify-center"
          >
            <RadioGroup.Indicator className="h-2 w-2 rounded-full dark:bg-slate-400 bg-slate-900" />
          </RadioGroup.Item>

          <span className="text-sm text-gray-700 dark:text-gray-500">
            {option.label}
          </span>
        </label>
      ))}
    </RadioGroup.Root>
  );
};

export { CustomRadioGroup };