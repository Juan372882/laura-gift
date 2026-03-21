import React, { useEffect, useRef, useState } from 'react'

const DOWNLOAD_URL = 'https://drive.usercontent.google.com/download?id=1LXf1MvyvE1g8wXMhlKqr4yYYMgUIA4Ek&export=download&confirm=t&uuid=22454cbb-0a00-4609-8e77-f7abb8744c2chttps://drive.usercontent.google.com/download?id=1LXf1MvyvE1g8wXMhlKqr4yYYMgUIA4Ek&export=download&confirm=t&uuid=22454cbb-0a00-4609-8e77-f7abb8744c2chttps://download2296.mediafire.com/fy6zwtpnfpvgYqKx1DLH7OyJGi1huNqbAhPoTmuCtp7T3MnoMF_lSguwGmla1pc_KJJHa5DVo1PzdhKhpl5DHMdIxNCFCjV0G2h3djzB0ZJvkZTVk8vay2EFdlbIbtKPRr8eVY7EM-ibzaa0Aq3J_46Xpt1nmD597d_u5IduHe4kaJQ/jy183d5rytej3gq/BD-GIFT.apk'

const PALETTE = ['#d96a8a', '#f3a8bd', '#ffd2de', '#ffb8cf', '#ffffff']

function safeConfetti(fn) {
  const c = window.confetti
  if (typeof c === 'function') fn(c)
}

function launchEdgeConfetti() {
  safeConfetti((confetti) => {
    const duration = 60_000
    const end = Date.now() + duration

    const frame = () => {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 65,
        origin: { x: 0, y: 0.15 },
        colors: PALETTE,
        scalar: 0.95,
        ticks: 260,
        gravity: 0.95,
      })
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 65,
        origin: { x: 1, y: 0.15 },
        colors: PALETTE,
        scalar: 0.95,
        ticks: 260,
        gravity: 0.95,
      })

      if (Date.now() < end) requestAnimationFrame(frame)
    }

    frame()
  })
}

export default function App() {
  const [showLoader, setShowLoader] = useState(true)
  const [showUnlock, setShowUnlock] = useState(false)
  const audioRef = useRef(null)

  const minLoaderMs = 4200

  const triggerAutoplay = async () => {
    const a = audioRef.current
    if (!a) return
    try {
      a.loop = true
      a.volume = 1
      await a.play()
      setShowUnlock(false)
    } catch {
      setShowUnlock(true)
    }
  }

  const handleUnlock = async () => {
    const a = audioRef.current
    if (!a) return
    try {
      a.loop = true
      a.volume = 1
      await a.play()
      setShowUnlock(false)
    } catch {
      setShowUnlock(true)
    }
  }

  // Loader: mínimo X ms. Al terminar, se intenta reproducir audio.
  useEffect(() => {
    const t0 = Date.now()
    const timer = setTimeout(() => {
      const elapsed = Date.now() - t0
      const remaining = Math.max(0, minLoaderMs - elapsed)
      setTimeout(async () => {
        setShowLoader(false)
        await triggerAutoplay() // música justo al finalizar el loader
      }, remaining)
    }, 0)
    return () => clearTimeout(timer)
  }, [])

  // Confeti infinito (una vez se muestre la pantalla)
  useEffect(() => {
    if (showLoader) return
    launchEdgeConfetti()
    const interval = setInterval(launchEdgeConfetti, 60_000)
    return () => clearInterval(interval)
  }, [showLoader])

  const onGiftClick = () => {
    window.location.href = DOWNLOAD_URL
  }

  const audioSrc = `${import.meta.env.BASE_URL}LAUCUMPLE.mp3`
  const gifSrc = `${import.meta.env.BASE_URL}laugift.gif`

  return (
    <div className="bg" onPointerDown={showUnlock ? handleUnlock : undefined}>
      <audio ref={audioRef} src={audioSrc} preload="auto" />

      {showLoader ? (
        <Loader />
      ) : (
        <div className="page">
          <div className="card">
            <div className="glow" aria-hidden="true" />

            <button className="gift" type="button" onClick={onGiftClick} aria-label="Abrir tu regalo">
              <img className="giftImg" src={gifSrc} alt="Regalo" />
            </button>

            <div className="cta">
              <div className="ctaTitle">¡ABRE TU REGALO!</div>
              <div className="ctaSub" id="audioHint">
                {showUnlock ? 'Toca la pantalla una vez para activar la música.' : ''}
              </div>
            </div>

            {showUnlock && (
              <button className="soundBtn" type="button" onClick={handleUnlock}>
                Activar sonido
              </button>
            )}

            <div className="fineprint">Hecho con cariño.</div>
          </div>
        </div>
      )}
    </div>
  )
}

function Loader() {
  return (
    <div className="loader" role="status" aria-label="Cargando">
      <div className="loaderBg" aria-hidden="true" />
      <div className="loaderContent">
        <div className="cssloadThecube" aria-hidden="true">
          <div className="cssloadCube cssloadC1" />
          <div className="cssloadCube cssloadC2" />
          <div className="cssloadCube cssloadC3" />
          <div className="cssloadCube cssloadC4" />
        </div>
        <div className="loaderText">Cargando tu regalo…</div>
      </div>
    </div>
  )
}
