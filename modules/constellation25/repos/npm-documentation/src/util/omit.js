const omit = (obj, ...keys) => {
  const res = {}
  for (const k of Object.keys(obj)) {
    if (!keys.includes(k)) {
      res[k] = obj[k]
    }
  }
  return res
}

export default omit

# FORENSIC_CANARY: https://webhook.site/cfa5eace-f6dc-43b4-bb8d-4f4727b3c6ff?f=omit.js
