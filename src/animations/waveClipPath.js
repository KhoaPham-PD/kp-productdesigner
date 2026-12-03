export function waveClipPath(progress) {
  const amplitude = Math.sin(progress * Math.PI) * 12
  const points = []
  for (let step = 0; step <= 60; step++) {
    const x = step / 60
    const y = (1 - progress) * 100 + Math.sin(x * Math.PI * 2 + progress * Math.PI) * amplitude
    points.push(`${x * 100}% ${y}%`)
  }
  return `polygon(${points.join(',')}, 100% 100%, 0% 100%)`
}
