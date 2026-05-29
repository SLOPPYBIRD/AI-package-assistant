import { useState } from 'react'
import { AuthContext } from './auth.js'
const USERS_KEY = 'slv-events-users'
const SESSION_KEY = 'slv-events-current-user'

function readJson(key, fallback) {
  try {
    const value = window.localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

function writeJson(key, value) {
  window.localStorage.setItem(key, JSON.stringify(value))
}

function cleanEmail(email) {
  return email.trim().toLowerCase()
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => readJson(USERS_KEY, []))
  const [currentUser, setCurrentUser] = useState(() => readJson(SESSION_KEY, null))

  function persistUsers(nextUsers) {
    setUsers(nextUsers)
    writeJson(USERS_KEY, nextUsers)
  }

  function signUp(profile) {
    const email = cleanEmail(profile.email)
    const exists = users.some((user) => user.email === email)

    if (exists) {
      return { ok: false, message: 'An account with this email already exists.' }
    }

    const nextUser = {
      id: crypto.randomUUID(),
      name: profile.name.trim(),
      email,
      phone: profile.phone.trim(),
      location: profile.location.trim(),
      password: profile.password,
      savedEvent: null,
    }
    const safeSessionUser = { ...nextUser, password: undefined }
    const nextUsers = [...users, nextUser]

    persistUsers(nextUsers)
    setCurrentUser(safeSessionUser)
    writeJson(SESSION_KEY, safeSessionUser)

    return { ok: true }
  }

  function signIn(credentials) {
    const email = cleanEmail(credentials.email)
    const user = users.find((item) => item.email === email && item.password === credentials.password)

    if (!user) {
      return { ok: false, message: 'Email or password is incorrect.' }
    }

    const safeSessionUser = { ...user, password: undefined }
    setCurrentUser(safeSessionUser)
    writeJson(SESSION_KEY, safeSessionUser)

    return { ok: true }
  }

  function signOut() {
    setCurrentUser(null)
    window.localStorage.removeItem(SESSION_KEY)
  }

  function saveEventDetails(details) {
    if (!currentUser) return

    const nextUsers = users.map((user) =>
      user.id === currentUser.id
        ? {
            ...user,
            location: details.location,
            phone: details.phone,
            savedEvent: details,
          }
        : user,
    )
    const updatedUser = nextUsers.find((user) => user.id === currentUser.id)
    const safeSessionUser = { ...updatedUser, password: undefined }

    persistUsers(nextUsers)
    setCurrentUser(safeSessionUser)
    writeJson(SESSION_KEY, safeSessionUser)
  }

  const value = {
    currentUser,
    isSignedIn: Boolean(currentUser),
    saveEventDetails,
    signIn,
    signOut,
    signUp,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
