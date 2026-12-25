const AUTHOR_NAMES = {
  1: 'Leanne Graham',
  2: 'Ervin Howell',
  3: 'Clementine Bauch',
  4: 'Patricia Lebsack',
  5: 'Chelsey Dietrich',
  6: 'Dennis Schulist',
  7: 'Kurtis Weissnat',
  8: 'Nicholas Runolfsdottir',
  9: 'Glenna Reichert',
  10: 'Clementina DuBuque',
}

export function getAuthorName(userId) {
  return AUTHOR_NAMES[userId] || 'Guest Author'
}
