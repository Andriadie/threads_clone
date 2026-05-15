interface SearchBarProps {
  placeholder?: string;
}

export function SearchBar({ placeholder = "Cari..." }: SearchBarProps) {
  return (
    <div className="w-full max-w-sm px-4">
      <input
        type="text"
        placeholder={placeholder}
        className="w-full bg-[#1a1a1a] border border-[#3a3a3a] rounded-xl px-4 py-3 text-[15px] text-white placeholder-[#6b6b6b] outline-none focus:border-[#6b6b6b] transition-colors"
      />
    </div>
  );
}
