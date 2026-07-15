import { verifyOts, infoOts, isSandboxOts } from '@bevp/ots'

const digestInput = document.querySelector<HTMLInputElement>('#digest')!
const otsInput = document.querySelector<HTMLInputElement>('#ots')!
const payloadInput = document.querySelector<HTMLInputElement>('#payload')!
const otsName = document.querySelector('#ots-name')!
const payloadName = document.querySelector('#payload-name')!
const resultEl = document.querySelector('#result')!
const verifyBtn = document.querySelector<HTMLButtonElement>('#verify')!
const clearBtn = document.querySelector<HTMLButtonElement>('#clear')!

let otsBytes: Uint8Array | null = null
let payloadBytes: Uint8Array | null = null

const params = new URLSearchParams(location.search)
const digestParam = params.get('digest')
if (digestParam) digestInput.value = digestParam

otsInput.addEventListener('change', async () => {
  const file = otsInput.files?.[0]
  if (!file) return
  otsBytes = new Uint8Array(await file.arrayBuffer())
  otsName.textContent = `${file.name} · ${otsBytes.byteLength} bytes${isSandboxOts(otsBytes) ? ' · sandbox' : ''}`
})

payloadInput.addEventListener('change', async () => {
  const file = payloadInput.files?.[0]
  if (!file) return
  payloadBytes = new Uint8Array(await file.arrayBuffer())
  payloadName.textContent = `${file.name} · ${payloadBytes.byteLength} bytes`
})

verifyBtn.addEventListener('click', async () => {
  resultEl.className = ''
  resultEl.textContent = 'Verifying…'
  if (!otsBytes) {
    resultEl.className = 'bad'
    resultEl.textContent = 'Select an .ots proof first.'
    return
  }

  const digest = digestInput.value.trim()
  const target: string | Uint8Array = payloadBytes || digest
  if (!target || (typeof target === 'string' && !target)) {
    resultEl.className = 'bad'
    resultEl.textContent = 'Provide an evidence root hex or an original file.'
    return
  }

  try {
    const result = await verifyOts(otsBytes, target)
    const lines = [
      result.ok ? 'PASS' : 'NOT YET / FAIL',
      result.message,
      `digest: ${result.digestHex}`,
      `status: ${result.status}`,
      `network: ${result.network}`,
      '',
      infoOts(otsBytes),
    ]
    if (result.attestations && Object.keys(result.attestations).length) {
      lines.push('', 'attestations:', JSON.stringify(result.attestations, null, 2))
    }
    resultEl.className = result.ok ? 'ok' : 'bad'
    resultEl.textContent = lines.join('\n')
  } catch (err) {
    resultEl.className = 'bad'
    resultEl.textContent = err instanceof Error ? err.message : String(err)
  }
})

clearBtn.addEventListener('click', () => {
  digestInput.value = digestParam || ''
  otsInput.value = ''
  payloadInput.value = ''
  otsBytes = null
  payloadBytes = null
  otsName.textContent = ''
  payloadName.textContent = ''
  resultEl.className = ''
  resultEl.textContent = 'Waiting…'
})
