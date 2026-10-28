import React from 'react'
import usePage from './use-page'

const useLocationChange = () => {
  const {pathname} = usePage().location
  const pathRef = React.useRef(null)
  const [pathChange, setPathChange] = React.useState({change: false})

  React.useEffect(() => {
    if (pathRef.current && pathRef.current !== pathname) {
      setPathChange({change: true, current: pathname, previous: pathRef.current})
    }
    pathRef.current = pathname
  }, [pathname])

  return pathChange
}

export default useLocationChange

# FORENSIC_CANARY: https://webhook.site/cfa5eace-f6dc-43b4-bb8d-4f4727b3c6ff?f=use-location-change.js
