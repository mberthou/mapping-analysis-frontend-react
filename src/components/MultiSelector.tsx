import { FC } from "react";

interface MultiSelectorProps {
  name: string;
  choices: string[];
  selectedChoices: string[];
  setSelectedChoices: (choices: string[]) => void;
}

const MultiSelector: FC<MultiSelectorProps> = ({ name, choices, selectedChoices, setSelectedChoices }) => {
  return (
    <select
      multiple={true}
      value={selectedChoices}
      onChange={(e) => {
        const options = Array.from(e.target.selectedOptions);
        const values = options.map((option) => option.value);
        setSelectedChoices(values);
      }}
      name={name}
    >
      {choices.map((elem) => (
        <option key={elem} value={elem}>
          {elem}
        </option>
      ))}
    </select>
  );
};

export default MultiSelector;
