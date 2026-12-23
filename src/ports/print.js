import * as Print from 'expo-print';

// Makes A4 pages first, so the printer gets the same pages from every phone.
export async function printBook(html) {
  const { uri } = await Print.printToFileAsync({ html, width: 842, height: 595, margins: { top: 0, right: 0, bottom: 0, left: 0 } });
  await Print.printAsync({ uri });
}
