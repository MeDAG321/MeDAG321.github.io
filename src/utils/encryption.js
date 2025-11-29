const SECRET_KEY = 'ProductCompareAI_2024_Secret_Key_XYZ'

export function encryptKey(apiKey) {
  let encrypted = ''
  for (let i = 0; i < apiKey.length; i++) {
    encrypted += String.fromCharCode(
      apiKey.charCodeAt(i) ^ SECRET_KEY.charCodeAt(i % SECRET_KEY.length)
    )
  }
  return btoa(encrypted)
}

export function decryptKey(encryptedKey) {
  const decoded = atob(encryptedKey)
  let decrypted = ''
  for (let i = 0; i < decoded.length; i++) {
    decrypted += String.fromCharCode(
      decoded.charCodeAt(i) ^ SECRET_KEY.charCodeAt(i % SECRET_KEY.length)
    )
  }
  return decrypted
}
