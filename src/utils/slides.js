// Pure helpers for moving between slides. Both wrap around: after the last slide comes the first.

export function nextIndex(current, count) {
  return (current + 1) % count
}

export function previousIndex(current, count) {
  return (current - 1 + count) % count
}
