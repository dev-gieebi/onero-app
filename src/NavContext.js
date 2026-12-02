import { createContext, useContext } from 'react'

// go(view, { svc }) lance la transition de page ; view = vue active.
export const NavContext = createContext({ view: 'accueil', go: () => {}, ready: false })
export const useNav = () => useContext(NavContext)
