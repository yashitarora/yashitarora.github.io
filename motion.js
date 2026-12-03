(() => {
  const canvas = document.querySelector('#orbit')
  const context = canvas.getContext('2d')
  const scene = canvas.parentElement
  const toggle = document.querySelector('.motion')
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  const pointerOK = window.matchMedia('(hover: hover) and (pointer: fine)')
  const cards = [...document.querySelectorAll('.card-shell')]
  const reveals = [...document.querySelectorAll('[data-reveal]')]
  const TAU = Math.PI * 2
  const texture = document.createElement('canvas')
  const textureSize = 352
  texture.width = texture.height = textureSize
  const textureContext = texture.getContext('2d')
  let seed = 91750

  function nextRandom() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }

  const stars = Array.from({ length: 155 }, () => ({
    x: nextRandom(), y: nextRandom(), depth: nextRandom(), shine: nextRandom()
  }))

  let width = 0
  let height = 0
  let heroScroll = 0
  let running = !reduced.matches
  let visible = true
  let frame = 0
  let pointerX = 0
  let pointerY = 0
  let cameraX = 0
  let cameraY = 0
  let lastTime = 0
  let lastTravel = 0

  function makePlanetTexture() {
    if (!textureContext) return
    const paint = textureContext.createImageData(textureSize, textureSize)
    const half = textureSize / 2
    for (let py = 0; py < textureSize; py++) {
      const y = (py + .5 - half) / half
      for (let px = 0; px < textureSize; px++) {
        const x = (px + .5 - half) / half
        const distance = Math.hypot(x, y)
        if (distance > 1) continue
        const z = Math.sqrt(1 - distance * distance)
        const longitude = Math.atan2(x, z)
        const latitude = Math.asin(y)
        const turbulence = Math.sin(longitude * 14 + 2.5 * Math.sin(latitude * 11)) * .13
          + Math.cos(latitude * 23 - Math.sin(longitude * 11) * 2) * .11
          + (nextRandom() - .5) * .16
        const cloud = .52 + .27 * Math.sin(latitude * 29 + Math.sin(longitude * 6) * 1.4 + turbulence * 7) + turbulence
        const light = Math.max(0, -.53 * x - .62 * y + .46 * z)
        const limb = Math.pow(1 - z, 3.1) * (.43 + light * .57)
        const index = (py * textureSize + px) * 4
        paint.data[index] = 10 + light * (60 + cloud * 75) + limb * 76
        paint.data[index + 1] = 16 + light * (56 + cloud * 62) + limb * 82
        paint.data[index + 2] = 40 + light * (74 + cloud * 77) + limb * 114
        paint.data[index + 3] = Math.min(255, (1 - distance) * half * 255)
      }
    }
    textureContext.putImageData(paint, 0, 0)
  }

  function render(time) {
    if (!context || !width || !height) return
    if (running && !reduced.matches) {
      cameraX += (pointerX - cameraX) * .085
      cameraY += (pointerY - cameraY) * .085
      lastTime = time / 1000
      lastTravel = heroScroll
    }
    const t = lastTime
    const travel = lastTravel
    const centerX = width * .52 + cameraX * 18
    const centerY = height * .49 + cameraY * 12 - travel * 28
    const radius = Math.min(width, height) * .275

    context.clearRect(0, 0, width, height)
    for (const star of stars) {
      const x = (star.x * width - cameraX * 19 * star.depth + width) % width
      const y = (star.y * height + travel * 34 * star.depth - cameraY * 15 * star.depth + height) % height
      const opacity = (.25 + star.shine * .64) * (.86 + Math.sin(t * .34 + star.x * 18) * .13)
      context.fillStyle = 'rgba(198,211,255,' + opacity + ')'
      const size = star.shine > .95 ? 1.7 : .45 + star.depth * .68
      context.fillRect(x, y, size, size)
    }

    const halo = context.createRadialGradient(centerX, centerY, radius * .74, centerX, centerY, radius * 1.45)
    halo.addColorStop(0, 'rgba(118,109,255,0.18)')
    halo.addColorStop(.42, 'rgba(126,118,255,0.28)')
    halo.addColorStop(1, 'rgba(126,118,255,0)')
    context.fillStyle = halo
    context.fillRect(centerX - radius * 1.45, centerY - radius * 1.45, radius * 2.9, radius * 2.9)

    const inclination = .33 + travel * .25 + cameraY * .12
    const plane = -.46 + travel * .37 + cameraX * .11
    const cp = Math.cos(plane)
    const sp = Math.sin(plane)

    function orbitPoint(angle, distance) {
      const a = Math.cos(angle) * distance
      const b = Math.sin(angle) * distance
      const y = b * Math.sin(inclination)
      const depth = b * Math.cos(inclination)
      const scale = 8 / (8 - depth / radius)
      return [centerX + (a * cp - y * sp) * scale, centerY + (a * sp + y * cp) * scale, depth]
    }

    function drawOrbit(distance, foreground, color, weight) {
      const [x, y] = orbitPoint(foreground ? 0 : Math.PI, distance)
      context.beginPath()
      context.moveTo(x, y)
      for (let i = 1; i <= 75; i++) {
        const [px, py] = orbitPoint((foreground ? 0 : Math.PI) + Math.PI * i / 75, distance)
        context.lineTo(px, py)
      }
      context.lineWidth = weight
      context.strokeStyle = color
      context.stroke()
    }

    const nearOrbit = radius * 1.62
    const farOrbit = radius * 1.83
    drawOrbit(farOrbit, false, '#9d9cef29', .7)
    drawOrbit(nearOrbit, false, '#adb9ff8c', 1)
    context.save()
    context.translate(centerX, centerY)
    context.rotate(-.19 + travel * .15 + cameraX * .08)
    context.drawImage(texture, -radius, -radius, radius * 2, radius * 2)
    context.restore()
    drawOrbit(farOrbit, true, '#9d9cef42', .7)
    drawOrbit(nearOrbit, true, '#bbcaffb8', 1.1)

    const moonAngle = (t * .42 + travel * Math.PI * .85) % TAU
    const [moonX, moonY, moonDepth] = orbitPoint(moonAngle, nearOrbit)
    if (moonDepth >= 0 || Math.hypot(moonX - centerX, moonY - centerY) > radius) {
      context.beginPath()
      context.arc(moonX, moonY, moonDepth > 0 ? 3.1 : 2.3, 0, TAU)
      context.shadowColor = '#aebdff'
      context.shadowBlur = 15
      context.fillStyle = '#e5edff'
      context.fill()
      context.shadowBlur = 0
    }
  }

  function requestDraw() {
    if (context && !frame) frame = requestAnimationFrame(draw)
  }

  function draw(time) {
    frame = 0
    render(time)
    if (running && visible && !document.hidden) requestDraw()
  }

  function updateScroll() {
    const available = document.documentElement.scrollHeight - window.innerHeight
    const fraction = available > 0 ? window.scrollY / available : 0
    document.documentElement.style.setProperty('--progress', String(Math.min(1, Math.max(0, fraction))))
    heroScroll = Math.min(1, Math.max(0, window.scrollY / Math.max(1, height)))
  }

  const revealObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entry.target.classList.remove('pending')
      revealObserver.unobserve(entry.target)
    }
  }, { rootMargin: '0px 0px -30px', threshold: .08 })

  function applyMotion(enabled) {
    running = enabled && !reduced.matches
    document.body.classList.toggle('motion-active', running)
    toggle.textContent = running ? 'Pause motion' : 'Play motion'
    toggle.setAttribute('aria-pressed', String(!running))
    toggle.hidden = reduced.matches || !context
    if (!running) {
      pointerX = pointerY = 0
      if (reduced.matches) {
        cameraX = cameraY = lastTime = lastTravel = 0
      }
      cards.forEach(resetTilt)
    }
    requestDraw()
  }

  function resetTilt(card) {
    card.style.removeProperty('--rx')
    card.style.removeProperty('--ry')
  }

  if (running) {
    reveals.forEach(el => {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.classList.add('pending')
        revealObserver.observe(el)
      }
    })
  }

  if (context) {
    makePlanetTexture()
    scene.classList.add('ready')
    new ResizeObserver(entries => {
      const { width: w, height: h } = entries[0].contentRect
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      width = w
      height = h
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      updateScroll()
      requestDraw()
    }).observe(scene)
    new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting
      if (visible && running) requestDraw()
    }).observe(scene)
    scene.addEventListener('pointermove', event => {
      if (!running || !pointerOK.matches) return
      const rect = scene.getBoundingClientRect()
      pointerX = ((event.clientX - rect.left) / rect.width - .5) * 2
      pointerY = ((event.clientY - rect.top) / rect.height - .5) * 2
    })
    scene.addEventListener('pointerleave', () => { pointerX = pointerY = 0 })
  }

  cards.forEach(card => {
    card.addEventListener('pointermove', event => {
      if (!running || !pointerOK.matches) return
      const rect = card.getBoundingClientRect()
      card.style.setProperty('--rx', ((.5 - (event.clientY - rect.top) / rect.height) * 8) + 'deg')
      card.style.setProperty('--ry', (((event.clientX - rect.left) / rect.width - .5) * 9) + 'deg')
    })
    card.addEventListener('pointerleave', () => resetTilt(card))
  })

  let userPaused = false
  toggle.addEventListener('click', () => {
    userPaused = running
    applyMotion(!userPaused)
  })
  reduced.addEventListener('change', () => applyMotion(!userPaused))
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && running && visible) requestDraw()
  })
  window.addEventListener('scroll', updateScroll, { passive: true })
  window.addEventListener('resize', updateScroll)
  updateScroll()
  applyMotion(!userPaused)
})()
