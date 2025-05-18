interface TextInputProps {
    id: string;
    label: string;
    type: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    error?: string;
}

const TextInput : React.FC<TextInputProps> = ({ id, label, type, value, onChange, error }) => (
    <div>
        <label htmlFor={id} className="block text-blue-500 mb-1">
            {label} *
        </label>
        <input
            id={id}
            type={type}
            name={id}
            value={value}
            onChange={onChange}
            placeholder={label}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
            required
            minLength={id.includes("password") ? 8 : undefined}
        />
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
);

export default TextInput;