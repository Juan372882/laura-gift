import React, { useEffect, useRef, useState } from 'react'

const DOWNLOAD_URL = 'https://download1336.mediafire.com/mpxxqfssb6vglGSjnysTARP0D3hLgdCtXXqNs8OfhPde7F42GMGSnkc_R_xolgDyTOgO7dUjjO6VXM4nC7rXP7FNT3Qhy6dIFFMdxxVTkPHmycqb46cR8ET49WTq-Z6X7kdJO8iPIrzHVR1L4nDnig1SWunkVEkvOvbc0G4vYCY-nqU/6yjxpybgmquwdqh/BD-GIFT.apkhttps://download1336.mediafire.com/yv7hj1dko3xg0aHhoRDGiTn1chh79uIjHxk8SZdPIfFPPqHNGpzzpCf795NVBv5bzlWS1t3jhwkD7sOgklNuT9LP2PDiv8gjVbCXu9THolU_mKnJCqABJ3TEd5KU3KLCBYZYEYLXzAuKaSDYMxpKpqvChbj35v90gG8sG0PZOd9p7NM/6yjxpybgmquwdqh/BD-GIFT.apkhttps://download1336.mediafire.com/5phza4e511fgn5xTXU_fCqIpbD0YNd20tJPw4Ryu3cTMtqdNeJ5jt1BhFDO3V8WUjaa_Xg4PWzTkxP1WHFIhK1g2RLrTM4DjZ2qI35YiDmK07spIiKlTIxMfxuwOp0JAKimtFfx3A0P7FHSRNJoxkzyoxp-eVHlM0j9yTqS5RwSZnF4/6yjxpybgmquwdqh/BD-GIFT.apkhttps://download1336.mediafire.com/5phza4e511fgLH2Uk93cAFc1N5F1wJkxO-I5NZdQSo0Hl08RCm-H2Mzi5dr7JM85MO0gZVgt6r0MkqvIPMjIIEBja8xd7XcxGWxfkZ_UnePC0KEdI2uPaapaKTu92o1__HJFIOZdPi3vsGIFmWoRS5rWVI2iqQcCy5jh0MNruRxFXSA/6yjxpybgmquwdqh/BD-GIFT.apkhttps://download1336.mediafire.com/nuuu3f7dj1ngfIAcEOsjAKbHKjHObblQVVfZnFgBpHPC-1nalIvO5Lo1JIeuiQhLo8spg9lIVVQOoz8M3qCdyMtFNu78X_QPyLRkPOnmRjmsHGjmdM6TA4zI65zNf9auux43nNTHt07FtZx_wzYFBIv6cuV5DCHi2gMNaZVtm2K8EkQ/6yjxpybgmquwdqh/BD-GIFT.apkhttps://download1336.mediafire.com/1lgt8i3of1sguvnjZBp0oiwAxiZPaTiTQWoxpkPW_CEE3r-lv-_81k7lY9cR4iyykBaAx1BM0-8OrvBtx1jBTy6g9yMBoLzounvitQg5TBi-7cBH-vk3Rzen9RkQGyVl-Vdg62sEtXyRnOy6-xajRD8Y_wzoGR88dEP_cojHoCjYJy0/6yjxpybgmquwdqh/BD-GIFT.apkhttps://drive.usercontent.google.com/download?id=1LXf1MvyvE1g8wXMhlKqr4yYYMgUIA4Ek&export=download&confirm=t&uuid=22454cbb-0a00-4609-8e77-f7abb8744c2c'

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
