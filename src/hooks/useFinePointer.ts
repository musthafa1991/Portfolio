import { useEffect, useState } from 'react'

function getFinePointer() {
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches
}

export function useFinePointer() {
  const [fine, setFine] = useState(getFinePointer)

  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine)')
    const onChange = () => setFine(media.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  return fine
}
