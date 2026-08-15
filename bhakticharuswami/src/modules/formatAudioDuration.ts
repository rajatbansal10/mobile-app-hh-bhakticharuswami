export const formatAudioDuration = (durationInSeconds: any) => {
  if (!durationInSeconds) return "0:00";

  const hours = Math.floor(durationInSeconds / 3600);
  const minutes = Math.floor((durationInSeconds % 3600) / 60);
  const seconds = Math.floor(durationInSeconds % 60);

  // Force seconds to always be two digits (e.g., 6 becomes "06")
  const paddedSeconds = seconds.toString().padStart(2, '0');

  // If the lecture is 1 hour or longer, include hours in the timestamp
  if (hours > 0) {
    const paddedMinutes = minutes.toString().padStart(2, '0');
    return `${hours}:${paddedMinutes}:${paddedSeconds}`; // Output: "1:25:36"
  }

  // Fallback for shorter tracks under an hour
  return `${minutes}:${paddedSeconds}`; // Output: "25:36"
}