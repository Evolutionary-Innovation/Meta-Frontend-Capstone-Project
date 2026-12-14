import { useState } from 'react'

const occasions = ['Birthday', 'Engagement', 'Anniversary']

function OccasionDropdown({
  id,
  labelId,
  value,
  onChange,
  error,
  triggerRef,
}) {
  const [isOpen, setIsOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const [keyboardNavigation, setKeyboardNavigation] = useState(false)
  const selectedIndex = occasions.indexOf(value)
  const activeOptionId = `${id}-option-${activeIndex}`
  const errorId = `${id}-error`

  function openDropdown(
    index = selectedIndex >= 0 ? selectedIndex : 0,
    fromKeyboard = false,
  ) {
    setActiveIndex(index)
    setKeyboardNavigation(fromKeyboard)
    setIsOpen(true)
  }

  function selectOption(index) {
    onChange(occasions[index])
    setActiveIndex(index)
    setKeyboardNavigation(false)
    setIsOpen(false)
  }

  function handleKeyDown(event) {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      if (!isOpen) {
        openDropdown(undefined, true)
      } else {
        setKeyboardNavigation(true)
        setActiveIndex((index) => (index + 1) % occasions.length)
      }
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      if (!isOpen) {
        openDropdown(occasions.length - 1, true)
      } else {
        setKeyboardNavigation(true)
        setActiveIndex(
          (index) => (index - 1 + occasions.length) % occasions.length,
        )
      }
    } else if (event.key === 'Home' && isOpen) {
      event.preventDefault()
      setKeyboardNavigation(true)
      setActiveIndex(0)
    } else if (event.key === 'End' && isOpen) {
      event.preventDefault()
      setKeyboardNavigation(true)
      setActiveIndex(occasions.length - 1)
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      if (!isOpen) {
        openDropdown(undefined, true)
      } else {
        selectOption(activeIndex)
      }
    } else if (event.key === 'Escape' && isOpen) {
      event.preventDefault()
      setIsOpen(false)
      setKeyboardNavigation(false)
    }
  }

  return (
    <div
      className={`occasion-dropdown${isOpen ? ' occasion-dropdown--open' : ''}`}
    >
      <button
        ref={triggerRef}
        className={`occasion-trigger${value ? ' occasion-trigger--selected' : ''}`}
        id={id}
        type="button"
        role="combobox"
        aria-labelledby={labelId}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={`${id}-listbox`}
        aria-activedescendant={isOpen ? activeOptionId : undefined}
        aria-required="true"
        aria-invalid={error || undefined}
        aria-describedby={error ? errorId : undefined}
        onClick={() => {
          if (isOpen) {
            setIsOpen(false)
            setKeyboardNavigation(false)
          } else {
            openDropdown()
          }
        }}
        onKeyDown={handleKeyDown}
        onBlur={() => {
          setIsOpen(false)
          setKeyboardNavigation(false)
        }}
      >
        {!value && (
          <span className="occasion-icon" aria-hidden="true">
            ✦
          </span>
        )}
        <span className="occasion-value">{value || 'Select occasion'}</span>
        <span className="occasion-chevron" aria-hidden="true">
          ⌄
        </span>
      </button>
      <ul
        className="occasion-options"
        id={`${id}-listbox`}
        role="listbox"
        aria-labelledby={labelId}
        hidden={!isOpen}
      >
        {occasions.map((occasion, index) => (
          <li
            className={`occasion-option${keyboardNavigation && activeIndex === index ? ' occasion-option--active' : ''}`}
            id={`${id}-option-${index}`}
            key={occasion}
            role="option"
            aria-selected={value === occasion}
            onMouseDown={(event) => event.preventDefault()}
            onMouseEnter={() => {
              setActiveIndex(index)
              setKeyboardNavigation(false)
            }}
            onClick={() => selectOption(index)}
          >
            {occasion}
          </li>
        ))}
      </ul>
      {error && (
        <p className="booking-error" id={errorId} role="alert">
          Select an occasion to continue.
        </p>
      )}
    </div>
  )
}

export default OccasionDropdown
