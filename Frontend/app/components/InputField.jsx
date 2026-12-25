export default function InputField({
  label,
  id,
  type = "text",
  required = false,
  value = "",
  onChange,
  onFocus,
  onBlur,
  autoComplete,
  placeholder,
}) {
  return (
    <div>
      {label && (
        <label htmlFor={id} className="mb-1.5 block font-semibold">
          {label}
        </label>
      )}
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        value={value}
        onChange={onChange}
        onFocus={onFocus}
        onBlur={onBlur}
        autoComplete={autoComplete}
        autoCapitalize={type === "text" ? "none" : undefined}
        placeholder={placeholder}
        className="block min-h-13 w-full rounded-xl border-2 border-ink/25 bg-transparent px-4 py-2.5 text-lg text-ink placeholder:text-ink/60 focus:border-ink/60"
      />
    </div>
  );
}
