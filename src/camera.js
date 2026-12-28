export function zoom(level) {
  return level * 10;
}

export function pan(degrees) {
  return ((degrees % 360) + 360) % 360;
}
