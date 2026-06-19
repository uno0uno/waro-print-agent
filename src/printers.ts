export type PrinterStatus = {
  configured: boolean
  name: string | null
}

export function getConfiguredPrinter(): PrinterStatus {
  return {
    configured: false,
    name: null,
  }
}

export async function printRawReceipt(_data: Uint8Array): Promise<void> {
  throw new Error('Thermal printing is not implemented yet.')
}
