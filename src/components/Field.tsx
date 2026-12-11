interface FieldProps {
  label: string
  type: 'text' | 'email' | 'password'
  value: string
  onChange: (value: string) => void
  autoComplete: string
  placeholder?: string
}

export default function Field({
  label,
  type,
  value,
  onChange,
  autoComplete,
  placeholder,
}: FieldProps) {
  return (
    <label className="block text-sm font-bold">
      {label}
      <input
        className="field mt-2 text-base"
        required
        type={type}
        value={value}
        autoComplete={autoComplete}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  )
}
