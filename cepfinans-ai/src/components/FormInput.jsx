function FormInput({
    label,
    name,
    value,
    onChange,
    type = "number",
    min = "0",
    step = "1",
    required = true,
    placeholder = "",
}) {
    return (
        <label className="block">
            <span className="text-sm font-medium text-slate-300">{label}</span>

            <input
                type={type}
                name={name}
                min={type === "number" ? min : undefined}
                step={type === "number" ? step : undefined}
                required={required}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-finwise-blue"
            />
        </label>
    );
}

export default FormInput;