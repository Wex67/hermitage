import { Check, ChevronDown, X } from 'lucide-react'
import { useId, useRef } from 'react'

type Option = { value: string; label: string }

export function CatalogueFilter({ label, closeLabel, value, options, onChange }: {
  label: string
  closeLabel: string
  value: string
  options: Option[]
  onChange: (value: string) => void
}) {
  const labelId = useId()
  const titleId = useId()
  const dialog = useRef<HTMLDialogElement>(null)

  return <div className="catalogue-filter">
    <span id={labelId}>{label}</span>
    <select aria-labelledby={labelId} value={value} onChange={event => onChange(event.target.value)}>
      {options.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
    </select>
    <button className="filter-trigger" type="button" aria-haspopup="dialog"
      aria-labelledby={labelId + ' ' + labelId + '-value'} onClick={() => dialog.current?.showModal()}>
      <span id={labelId + '-value'}>{options.find(option => option.value === value)?.label}</span>
      <ChevronDown size={18} aria-hidden="true" />
    </button>
    <dialog className="filter-sheet" ref={dialog} aria-labelledby={titleId}
      onClick={event => {
        if (event.target === event.currentTarget) dialog.current?.close()
      }}>
      <div className="filter-sheet-content">
        <header>
          <h2 id={titleId}>{label}</h2>
          <button type="button" aria-label={closeLabel} onClick={() => dialog.current?.close()}><X size={20} aria-hidden="true" /></button>
        </header>
        <ul>
          {options.map(option => <li key={option.value}>
            <button type="button" aria-pressed={option.value === value} onClick={() => {
              dialog.current?.close()
              onChange(option.value)
            }}>
              <span>{option.label}</span>
              {option.value === value && <Check size={18} aria-hidden="true" />}
            </button>
          </li>)}
        </ul>
      </div>
    </dialog>
  </div>
}
