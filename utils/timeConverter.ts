export function convertToSeconds(timeStr: string): number {
  const [minutes, seconds] = timeStr.trim().split(':').map(Number);
  return minutes * 60 + seconds;
}
