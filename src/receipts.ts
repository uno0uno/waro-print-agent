export type ReceiptLine = {
  name: string
  quantity: number
  total?: number
}

export type ReceiptPayload = {
  type: 'receipt' | 'kitchen'
  businessName: string
  orderNumber?: string
  lines: ReceiptLine[]
}

export function buildReceiptPreview(payload: ReceiptPayload): string {
  const header = [payload.businessName, payload.orderNumber ? `Order ${payload.orderNumber}` : null]
    .filter(Boolean)
    .join('\n')

  const lines = payload.lines
    .map((line) => `${line.quantity}x ${line.name}`)
    .join('\n')

  return `${header}\n${'-'.repeat(32)}\n${lines}\n`
}
