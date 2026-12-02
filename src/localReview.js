export const localReview = import.meta.env.MODE === 'recette' || ['localhost', '127.0.0.1'].includes(window.location.hostname)

export function simulateContact(result) {
  return (_url, {signal}) => new Promise((resolve, reject) => {
    const abort = () => {
      clearTimeout(timer)
      reject(signal.reason)
    }
    const timer = setTimeout(() => {
      signal.removeEventListener('abort', abort)
      resolve({ok: result === 'success', json: async () => ({success: result === 'success'})})
    }, 350)
    if (signal.aborted) abort()
    else signal.addEventListener('abort', abort, {once:true})
  })
}
