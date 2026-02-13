import { useState } from 'react'
import './App.css'
import image from './assets/yo.png'
import natalyNo from './assets/nataly-no.png'
import natalySi from './assets/nataly-si.png'

type Decision = 'si' | 'no' | null

function App() {
  const [decision, setDecision] = useState<Decision>(null)

  const today = new Date()
  const isSanValentin = today.getDate() === 14 && today.getMonth() === 1 // Febrero = 1

  if (!isSanValentin) {
    return <NotTimeYet />
  }

  return (
    <>
      {decision === null && (
        <Question onDecision={setDecision} />
      )}

      {decision === 'no' && (
        <ComoQueNo onChangeOpinion={() => setDecision(null)} />
      )}

      {decision === 'si' && <SabiaQueQuerias />}
    </>
  )
}

function Question({ onDecision }: { onDecision: (d: Decision) => void }) {
  return (
    <main className="main fade-in">
      <img src={image} className="yo" alt="Julio" />
      <section className="preguntas">
        <h1>Hola guapa, ¿Quieres ser mi San Valentín?</h1>
        <div className="buttons">
          <button onClick={() => onDecision('si')} className="button primary">
            Sí
          </button>
          <button onClick={() => onDecision('no')} className="button secondary">
            No
          </button>
        </div>
      </section>
    </main>
  )
}

function NotTimeYet() {
  return (
    <main className="main not-time fade-in">
      <section className="preguntas">
        <h1>Aún no es el momento...</h1>
        <div className="heart">💌</div>
      </section>
    </main>
  )
}

function ComoQueNo({ onChangeOpinion }: { onChangeOpinion(): void }) {
  return (
    <main className="main fade-in">
      <img src={natalyNo} className="yo shake" alt="Nataly enfadada" />
      <section className="preguntas">
        <h1>¿Estamos tontos?</h1>
        <span>Piensátelo otra vez, anda.</span>
        <button onClick={onChangeOpinion} className="button primary">
          Cambiar de opinión
        </button>
      </section>
    </main>
  )
}

function SabiaQueQuerias() {
  const [mostrarRamo, setMostrarRamo] = useState(false)

  if (mostrarRamo) {
    return (
      <main className="main fade-in">
        <section className="preguntas">
          <h1>Pídele a Julio el ramo 💐</h1>
          <img
            src="https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExNmNrOTRpMDU3eHFtYjVvdzlsdjR0Z2l6bGJ6MHZqazR4MWV0MDE2bSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/wvYNSqBAMDVx8CEYkt/giphy.gif"
            alt="Ramo"
          />
        </section>
      </main>
    )
  }

  return (
    <main className="main fade-in">
      <img
        src={natalySi}
        className="yo clickable"
        alt="Nataly feliz"
        onClick={() => setMostrarRamo(true)}
      />
      <section className="preguntas">
        <h1>Ole, sabía que dirías que sí</h1>
        <span>Bien hecho mi amor ❤️</span>
      </section>
    </main>
  )
}

export default App
