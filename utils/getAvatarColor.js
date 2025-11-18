const colors = [
  '#f44336',
  '#e91e63',
  '#9c27b0',
  '#2196f3',
  '#009688',
  '#ff9800',
];

export default function getAvatarColor(name) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash % colors.length);
  return colors[index];
}
