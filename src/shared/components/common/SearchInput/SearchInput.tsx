import { FiSearch } from "react-icons/fi";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

const SearchInput = ({
  value,
  onChange,
  placeholder = "ابحث هنا...",
  className = "",
}: SearchInputProps) => {
  return (
    <div className={`relative ${className}`}>
      <FiSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted text-xl" />
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full pr-12 pl-4 py-4 bg-surface-elevated border border-border-light/20 rounded-2xl focus:outline-hidden focus:ring-2 focus:ring-primary/50 transition-all shadow-sm text-text placeholder:text-text-muted/50"
      />
    </div>
  );
};

export default SearchInput;
