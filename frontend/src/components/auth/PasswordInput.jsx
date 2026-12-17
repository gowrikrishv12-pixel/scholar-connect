import { useState } from 'react'

function PasswordInput({ id, name, value, onChange, error, required = true, placeholder }) {
  const [visible, setVisible] = useState(false)
  const describedBy = error ? `${id}-error` : `${id}-hint`

  return <div className="password-control"><input id={id} name={name} type={visible ? 'text' : 'password'} value={value} onChange={onChange} required={required} minLength="8" placeholder={placeholder} aria-invalid={Boolean(error)} aria-describedby={describedBy} /><button type="button" onClick={() => setVisible((current) => !current)} aria-label={visible ? 'Hide password' : 'Show password'}>{visible ? 'Hide' : 'Show'}</button></div>
}

export default PasswordInput
