import {useEffect, useId, useRef, useState} from 'react';
import type {KeyboardEvent} from 'react';

function searchText(text: string) {
  return text.trim().toLocaleLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
}

export function CapsuleSelect<Value extends string>({
  label,
  wide = false,
  value,
  options,
  onChange,
}: {
  label: string;
  wide?: boolean;
  value: Value;
  options: {value: Value; label: string}[];
  onChange: (value: Value) => void;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const typed = useRef({prefix: '', time: 0});
  const selected = options.find(option => option.value === value);

  useEffect(() => {
    typed.current.prefix = '';
    if (!open) return;
    menu.current?.querySelector<HTMLButtonElement>('[aria-checked="true"]')?.focus();

    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) {
        setOpen(false);
      }
    }

    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, [open]);

  function close() {
    setOpen(false);
    trigger.current?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape' && open) {
      event.preventDefault();
      close();
      return;
    }

    const navigation = ['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key);
    const letter = open && !event.nativeEvent.isComposing && !event.ctrlKey && !event.metaKey &&
      !event.altKey && /^\p{L}$/u.test(event.key);
    if (!navigation && !letter) return;
    event.preventDefault();

    if (!open) {
      setOpen(true);
      return;
    }

    const items = Array.from(menu.current?.querySelectorAll<HTMLButtonElement>('button') ?? []);
    const current = items.findIndex(item => item === document.activeElement);

    if (letter) {
      const now = performance.now();
      const key = searchText(event.key);
      let prefix = now - typed.current.time < 700 ? typed.current.prefix + key : key;
      const rotated = [...items.slice(current + 1), ...items.slice(0, current + 1)];
      let match = prefix.length > key.length && current >= 0 &&
        searchText(items[current]!.textContent).startsWith(prefix) ? items[current] : undefined;
      match ??= rotated.find(item => searchText(item.textContent).startsWith(prefix));
      if (!match && prefix !== key) {
        prefix = key;
        match = rotated.find(item => searchText(item.textContent).startsWith(prefix));
      }
      typed.current = {prefix, time: now};
      match?.focus();
      return;
    }

    typed.current.prefix = '';
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1 :
      (current + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
    items[next]?.focus();
  }

  return (
    <div
      ref={root}
      className={wide ? 'capsule-select capsule-select--wide' : 'capsule-select'}
      onKeyDown={onKeyDown}
      onBlur={event => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={trigger}
        type="button"
        className="about-capsule capsule-select__trigger"
        aria-label={`${label}: ${selected?.label ?? ''}`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen(previous => !previous)}
      >
        <span className="capsule-select__label">{selected?.label}</span>
        <span className="capsule-select__chevron" aria-hidden="true" />
      </button>
      {open && (
        <div id={menuId} className="capsule-select__surface" ref={menu} role="menu" aria-label={label}>
          <div className="capsule-select__options" role="presentation">
            {options.map(option => (
              <button
                key={option.value}
                type="button"
                role="menuitemradio"
                aria-checked={option.value === value}
                tabIndex={-1}
                onClick={() => {
                  onChange(option.value);
                  close();
                }}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
