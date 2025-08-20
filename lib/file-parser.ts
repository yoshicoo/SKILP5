import mammoth from 'mammoth'
// @ts-ignore
import pdf from 'pdf-parse'

export async function parseWordDocument(buffer: Buffer): Promise<string> {
  try {
    const result = await mammoth.extractRawText({ buffer })
    return result.value
  } catch (error) {
    console.error('Word document parsing error:', error)
    throw new Error('Word文書の解析に失敗しました')
  }
}

export async function parsePdfDocument(buffer: Buffer): Promise<string> {
  try {
    const data = await pdf(buffer)
    return data.text
  } catch (error) {
    console.error('PDF document parsing error:', error)
    throw new Error('PDF文書の解析に失敗しました')
  }
}

export async function parseDocument(buffer: Buffer, mimeType: string): Promise<string> {
  if (mimeType === 'application/pdf') {
    return parsePdfDocument(buffer)
  } else if (
    mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
    mimeType === 'application/msword'
  ) {
    return parseWordDocument(buffer)
  } else {
    throw new Error('サポートされていないファイル形式です')
  }
}