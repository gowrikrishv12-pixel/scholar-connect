function FormField({ label, name, error, hint, children, ...props }) {
  const describedBy = error ? `${name}-error` : hint ? `${name}-hint` : undefined

  return <div className="form-field"><label htmlFor={name}>{label}{props.required && <span aria-hidden="true"> *</span>}</label>{children || <input id={name} name={name} aria-invalid={Boolean(error)} aria-describedby={describedBy} {...props} />}{hint && !error && <small id={`${name}-hint`}>{hint}</small>}{error && <small className="field-error" id={`${name}-error`} role="alert">{error}</small>}</div>
}

export default FormField
