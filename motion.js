(() => {
  const canvas = document.querySelector('#stars')
  const context = canvas.getContext('2d')
  const hero = document.querySelector('.hero')
  const constellation = document.querySelector('.constellation')
  const button = document.querySelector('.motion')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)')
  const videos = [...document.querySelectorAll('[data-motion-source]')]
  const visibleVideos = new Set()
  const cards = [...document.querySelectorAll('.card-shell')]
  let paused = false
  let frame = 0
  let width = 0
  let height = 0
  let lastTime = 0
  let drift = 0

  const stars = Array.from({ length: 285 }, () => ({
    x: Math.random(), y: Math.random(), depth: Math.random(), light: Math.random()
  }))

  const motionEnabled = () => !paused && !reduced.matches
  const isAnimating = () => motionEnabled() && !document.hidden

  function render(time) {
    frame = 0
    if (!context || !width || !height) return
    if (isAnimating()) {
      lastTime = time * .001
      drift = Math.min(window.scrollY, hero.offsetHeight) / Math.max(hero.offsetHeight, 1)
      constellation.style.setProperty('--drift', (-drift * 24) + 'px')
    }
    context.clearRect(0, 0, width, height)
    for (const star of stars) {
      const x = (star.x * width + Math.sin(lastTime * .065 + star.y) * star.depth * 10 + width) % width
      const y = (star.y * height - drift * star.depth * 48 + height) % height
      const size = .42 + star.depth * .7 + (star.light > .96 ? .58 : 0)
      const opacity = (.14 + star.light * .56) * (.88 + .12 * Math.sin(lastTime * .77 + star.x * 12))
      context.fillStyle = 'rgba(211,203,255,' + opacity + ')'
      context.fillRect(x, y, size, size)
    }
    if (isAnimating()) queueFrame()
  }

  function queueFrame() {
    if (!frame && context) frame = requestAnimationFrame(render)
  }

  function resize() {
    if (!context) return
    width = window.innerWidth
    height = window.innerHeight
    const density = Math.min(1.65, window.devicePixelRatio || 1)
    canvas.width = Math.round(width * density)
    canvas.height = Math.round(height * density)
    context.setTransform(density, 0, 0, density, 0, 0)
    queueFrame()
  }

  function updateVideo(video) {
    if (!isAnimating() || !visibleVideos.has(video)) {
      video.pause()
      if (reduced.matches) video.classList.remove('playing')
      return
    }
    if (!video.getAttribute('src')) video.src = video.dataset.motionSource
    video.play().catch(() => video.classList.remove('playing'))
  }

  const videoObserver = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) visibleVideos.add(target)
      else visibleVideos.delete(target)
      updateVideo(target)
    }
  })
  videos.forEach(video => {
    video.addEventListener('playing', () => video.classList.add('playing'))
    videoObserver.observe(video)
  })

  const revealObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entry.target.classList.remove('pending')
      revealObserver.unobserve(entry.target)
    }
  }, { rootMargin: '0px 0px -24px', threshold: .05 })
  if (motionEnabled()) {
    document.querySelectorAll('[data-reveal]').forEach(element => {
      if (element.getBoundingClientRect().top > innerHeight) {
        element.classList.add('pending')
        revealObserver.observe(element)
      }
    })
  }

  function clearTilt(card) {
    card.style.removeProperty('--rx')
    card.style.removeProperty('--ry')
  }

  cards.forEach(card => {
    card.addEventListener('pointermove', event => {
      if (!motionEnabled() || !finePointer.matches) return
      const rect = card.getBoundingClientRect()
      card.style.setProperty('--rx', ((.5 - (event.clientY - rect.top) / rect.height) * 5) + 'deg')
      card.style.setProperty('--ry', (((event.clientX - rect.left) / rect.width - .5) * 6) + 'deg')
    })
    card.addEventListener('pointerleave', () => clearTilt(card))
  })

  function applyMotionPreference() {
    document.body.classList.toggle('motion-active', motionEnabled())
    button.hidden = reduced.matches
    button.textContent = paused ? 'Play motion' : 'Pause motion'
    button.setAttribute('aria-pressed', String(paused))
    if (!motionEnabled()) cards.forEach(clearTilt)
    if (reduced.matches) {
      drift = lastTime = 0
      constellation.style.removeProperty('--drift')
    }
    videos.forEach(updateVideo)
    queueFrame()
  }

  button.addEventListener('click', () => {
    paused = !paused
    applyMotionPreference()
  })
  reduced.addEventListener('change', applyMotionPreference)
  document.addEventListener('visibilitychange', applyMotionPreference)
  window.addEventListener('resize', resize)
  resize()
  applyMotionPreference()
})()
