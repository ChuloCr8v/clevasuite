import React from "react";

type Props = {
  label: string;
  required?: boolean;
};

const CustomLabel = ({ label, required }: Props) => {
  return (
    <label className="flex items-center gap-2 text-gray-600 dark:text-gray-400 text-sm">
      {label}
      {required && <span className="text-red-600">{required}</span>}
    </label>
  );
};

export default CustomLabel;
