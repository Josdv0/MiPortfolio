import { useState } from 'react'
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'

const formStyles = `
  .cf-form {
    width: 100%;
    max-width: 560px;
    margin: 24px 0 28px;
    display: flex;
    flex-direction: column;
    gap: 16px;
    text-align: left;
  }
  .cf-row {
    display: grid;
    grid-template-columns: 1fr;
    gap: 16px;
  }
  @media (min-width: 600px) {
    .cf-row {
      grid-template-columns: 1fr 1fr;
    }
  }
  .cf-field {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .cf-label {
    font-size: 0.9rem;
    font-weight: 600;
    color: rgba(255, 255, 255, 0.92);
  }
  .cf-input,
  .cf-textarea {
    width: 100%;
    box-sizing: border-box;
    padding: 12px 14px;
    border-radius: 16px;
    border: 1px solid rgba(255, 255, 255, 0.28);
    background: rgba(15, 15, 20, 0.55);
    color: #ffffff;
    font-family: inherit;
    font-size: 0.95rem;
    line-height: 1.4;
    transition: border-color 0.45s cubic-bezier(.16, 1, .3, 1),
      background-color 0.45s cubic-bezier(.16, 1, .3, 1),
      box-shadow 0.45s cubic-bezier(.16, 1, .3, 1);
  }
  .cf-input::placeholder,
  .cf-textarea::placeholder {
    color: rgba(255, 255, 255, 0.52);
  }
  .cf-input:focus,
  .cf-textarea:focus {
    outline: none;
    border-color: #ffffff;
    background: rgba(15, 15, 20, 0.75);
    box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.16);
  }
  .cf-textarea {
    min-height: 118px;
    resize: vertical;
  }
  .cf-submit {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: 100%;
    padding: 13px 20px;
    border-radius: 16px;
    border: 1px solid rgba(255, 255, 255, 0.35);
    background: #111116;
    color: #ffffff;
    font-family: inherit;
    font-size: 0.95rem;
    font-weight: 600;
    cursor: pointer;
    transition: transform 0.45s cubic-bezier(.16, 1, .3, 1),
      background-color 0.45s cubic-bezier(.16, 1, .3, 1),
      box-shadow 0.45s cubic-bezier(.16, 1, .3, 1);
  }
  .cf-submit:hover:not(:disabled) {
    background: #1d1d26;
    transform: translateY(-3px);
    box-shadow: 0 12px 28px rgba(0, 0, 0, 0.28);
  }
  .cf-submit:disabled {
    opacity: 0.65;
    cursor: not-allowed;
  }
  .cf-icon {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
  }
  .cf-spin {
    animation: cf-rotate 1.25s linear infinite;
  }
  @keyframes cf-rotate {
    to { transform: rotate(360deg); }
  }
  .cf-alert {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 11px 14px;
    border-radius: 16px;
    font-size: 0.88rem;
  }
  .cf-alert--success {
    background: rgba(16, 185, 129, 0.18);
    border: 1px solid rgba(110, 231, 183, 0.45);
    color: #ecfdf5;
  }
  .cf-alert--error {
    background: rgba(15, 15, 20, 0.7);
    border: 1px solid rgba(254, 202, 202, 0.5);
    color: #ffe4e6;
  }
  .cf-honeypot {
    display: none !important;
  }
`

export default function ContactForm() {
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    setMessage('')

    const formData = new FormData(e.target)
    formData.append(
      'access_key',
      import.meta.env.VITE_WEB3FORMS_KEY || '604a87a5-031d-4702-bcab-c431f7c7be0d',
    )

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()

      if (data.success) {
        setStatus('success')
        setMessage('¡Mensaje enviado! Te responderé pronto.')
        e.target.reset()
      } else {
        setStatus('error')
        setMessage(data.message || 'No se pudo enviar el mensaje. Intenta de nuevo.')
      }
    } catch {
      setStatus('error')
      setMessage('Error de conexión. Verifica tu internet o escríbeme por correo.')
    }
  }

  return (
    <>
      <style>{formStyles}</style>
      <form className="cf-form" onSubmit={handleSubmit}>
        <input
          type="checkbox"
          name="botcheck"
          className="cf-honeypot"
          tabIndex={-1}
          autoComplete="off"
        />
        <input type="hidden" name="subject" value="Nuevo mensaje desde tu portafolio" />

        <div className="cf-row">
          <div className="cf-field">
            <label htmlFor="cf-name" className="cf-label">
              Nombre
            </label>
            <input
              id="cf-name"
              name="name"
              type="text"
              required
              placeholder="Tu nombre"
              className="cf-input"
            />
          </div>

          <div className="cf-field">
            <label htmlFor="cf-email" className="cf-label">
              Correo
            </label>
            <input
              id="cf-email"
              name="email"
              type="email"
              required
              placeholder="nombre@correo.com"
              className="cf-input"
            />
          </div>
        </div>

        <div className="cf-field">
          <label htmlFor="cf-message" className="cf-label">
            Mensaje
          </label>
          <textarea
            id="cf-message"
            name="message"
            required
            placeholder="Cuéntame sobre la oportunidad, proyecto o práctica..."
            className="cf-textarea"
          />
        </div>

        <button type="submit" disabled={status === 'loading'} className="cf-submit">
          {status === 'loading' ? (
            <>
              <Loader2 className="cf-icon cf-spin" />
              Enviando...
            </>
          ) : (
            <>
              <Send className="cf-icon" />
              Enviar mensaje
            </>
          )}
        </button>

        {status === 'success' && (
          <p className="cf-alert cf-alert--success" role="status">
            <CheckCircle2 className="cf-icon" />
            {message}
          </p>
        )}

        {status === 'error' && (
          <p className="cf-alert cf-alert--error" role="alert">
            <AlertCircle className="cf-icon" />
            {message}
          </p>
        )}
      </form>
    </>
  )
}