import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

interface BloodGroupSelectorProps {
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const BloodGroupSelector = ({ value, onChange, placeholder = "Select blood group" }: BloodGroupSelectorProps) => {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {bloodGroups.map((group) => (
          <SelectItem key={group} value={group}>
            <span className="flex items-center space-x-2">
              <span className="text-primary font-semibold">🩸</span>
              <span>{group}</span>
            </span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};

export default BloodGroupSelector;