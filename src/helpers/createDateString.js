function createDateString(timestamp) {
  const day = new Date(timestamp);

  if (timestamp === "0001-01-01T00:00:00")
    return 'publish date not available'
  else
    return day.toLocaleDateString('nl-NL', { year: 'numeric', month: 'long', day: '2-digit' });
}

export default createDateString;