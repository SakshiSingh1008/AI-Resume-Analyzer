import pdfParse from "pdf-parse-new";

export async function extractPdfText(buffer) {
  const data = await pdfParse(buffer);
  return data.text;
}
