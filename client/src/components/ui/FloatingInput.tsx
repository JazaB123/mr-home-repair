import { cx } from '@/lib/utils';

interface FloatingInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
}

export function FloatingInput({ label, id, className, ...props }: FloatingInputProps) {
  return (
    <div className="relative">
      <input
        id={id}
        placeholder=" "
        className={cx(
          'peer w-full rounded border border-gray-200 px-4 pb-2.5 pt-6 text-sm text-brand-black outline-none transition-colors',
          'focus:border-brand-yellow focus:ring-1 focus:ring-brand-yellow',
          className,
        )}
        {...props}
      />
      <label
        htmlFor={id}
        className={cx(
          'pointer-events-none absolute left-4 text-brand-gray-mid transition-all duration-200',
          // resting: vertically centred
          'top-1/2 -translate-y-1/2 text-sm',
          // floated up: when focused or has value
          'peer-focus:top-3 peer-focus:translate-y-0 peer-focus:text-[10px] peer-focus:font-semibold peer-focus:uppercase peer-focus:tracking-wider peer-focus:text-brand-yellow',
          'peer-[:not(:placeholder-shown)]:top-3 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:font-semibold peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-wider peer-[:not(:placeholder-shown)]:text-brand-gray-mid',
        )}
      >
        {label}
      </label>
    </div>
  );
}
