/**
 * Converts JSON array string into CSV format.
 */
export function jsonToCsv(jsonString: string): string {
  if (!jsonString.trim()) return '';

  const parsed = JSON.parse(jsonString);
  if (!Array.isArray(parsed)) {
    throw new Error('Input JSON must be an array of objects.');
  }
  if (parsed.length === 0) return '';

  const headers = Object.keys(parsed[0]);
  const csvRows: string[] = [];

  // Header row
  csvRows.push(headers.join(','));

  // Data rows
  for (const item of parsed) {
    const values = headers.map(header => {
      const val = item[header] ?? '';
      const stringified = typeof val === 'object' ? JSON.stringify(val) : String(val);
      // Escape commas or double quotes
      if (stringified.includes(',') || stringified.includes('"') || stringified.includes('\n')) {
        return `"${stringified.replace(/"/g, '""')}"`;
      }
      return stringified;
    });
    csvRows.push(values.join(','));
  }

  return csvRows.join('\n');
}

/**
 * Converts CSV format string into formatted JSON string.
 * NOTE (Workshop Starter Issue): Crashes if input text contains trailing empty lines.
 */
export function csvToJson(csvString: string): string {
  if (!csvString.trim()) return '[]';

  // DELIBERATE STARTER BUG FOR WORKSHOP PR:
  // Using split('\n') without removing trailing empty lines.
  // If the CSV string ends with a newline (\n), lines will contain an empty string "" at the end.
  const lines = csvString.split('\n');
  if (lines.length === 0) return '[]';

  const headers = lines[0].split(',').map(h => h.trim().replace(/^"|"$/g, ''));
  const result: Record<string, string>[] = [];

  for (let i = 1; i < lines.length; i++) {
    const currentLine = lines[i];
    
    // BUG HERE: For empty line "", currentLine.split(',') returns [""].
    // values[j] for j > 0 is undefined. Calling values[j].trim() crashes with TypeError!
    const values = currentLine.split(',');
    const obj: Record<string, string> = {};

    for (let j = 0; j < headers.length; j++) {
      obj[headers[j]] = values[j].trim().replace(/^"|"$/g, '');
    }
    result.push(obj);
  }

  return JSON.stringify(result, null, 2);
}
