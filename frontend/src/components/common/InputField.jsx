import { Mail, Lock, User } from "lucide-react";

const iconMap = {
  mail: Mail,
  lock: Lock,
  user: User,
};

const InputField = ({
  id,
  type,
  label,
  value,
  onChange,
  placeholder,
  required = true,
  icon,
  error,
}) => {
  const IconComponent = icon ? iconMap[icon] : null;

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      <div className="mt-1 relative">
        {IconComponent && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <IconComponent className="h-5 w-5 text-gray-400" />
          </div>
        )}
        <input
          id={id}
          type={type}
          required={required}
          className={`input-field ${icon ? "pl-10" : "px-4"}`}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
        />
      </div>
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
};

export default InputField;
