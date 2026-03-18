import { createContext, useContext, useReducer, useEffect } from 'react'

// Initial state
const initialState = {
  currentSection: 'dashboard',
  isDarkMode: true,
  sidebarCollapsed: false,
  streakCount: 21,
  xpCount: 2480,
  aiChatOpen: false,
  focusMode: false,
  notifications: [
    { id: 1, text: '🎉 New quiz available: Neural Networks', time: '2 minutes ago' },
    { id: 2, text: '📚 Reading list updated', time: '1 hour ago' },
    { id: 3, text: '🔥 You\'re on a 21-day streak!', time: 'Yesterday' }
  ],
  user: {
    name: 'Alex Rivera',
    email: 'alex@lumina.app',
    avatar: 'A'
  }
}

// Action types
const ActionTypes = {
  SET_SECTION: 'SET_SECTION',
  TOGGLE_THEME: 'TOGGLE_THEME',
  TOGGLE_SIDEBAR: 'TOGGLE_SIDEBAR',
  INCREMENT_STREAK: 'INCREMENT_STREAK',
  ADD_XP: 'ADD_XP',
  TOGGLE_AI_CHAT: 'TOGGLE_AI_CHAT',
  TOGGLE_FOCUS_MODE: 'TOGGLE_FOCUS_MODE',
  MARK_NOTIFICATION_READ: 'MARK_NOTIFICATION_READ'
}

// Reducer
function appReducer(state, action) {
  switch (action.type) {
    case ActionTypes.SET_SECTION:
      return { ...state, currentSection: action.payload }
    case ActionTypes.TOGGLE_THEME:
      return { ...state, isDarkMode: !state.isDarkMode }
    case ActionTypes.TOGGLE_SIDEBAR:
      return { ...state, sidebarCollapsed: !state.sidebarCollapsed }
    case ActionTypes.INCREMENT_STREAK:
      return { 
        ...state, 
        streakCount: state.streakCount + 1,
        xpCount: state.xpCount + 10
      }
    case ActionTypes.ADD_XP:
      return { 
        ...state, 
        xpCount: state.xpCount + action.payload 
      }
    case ActionTypes.TOGGLE_AI_CHAT:
      return { ...state, aiChatOpen: !state.aiChatOpen }
    case ActionTypes.TOGGLE_FOCUS_MODE:
      return { ...state, focusMode: !state.focusMode }
    case ActionTypes.MARK_NOTIFICATION_READ:
      return {
        ...state,
        notifications: state.notifications.map(n =>
          n.id === action.payload ? { ...n, read: true } : n
        )
      }
    default:
      return state
  }
}

// Context
const AppContext = createContext()

// Provider
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Apply theme to document
  useEffect(() => {
    const html = document.documentElement
    if (state.isDarkMode) {
      html.classList.add('dark')
      html.classList.remove('light')
    } else {
      html.classList.add('light')
      html.classList.remove('dark')
    }
  }, [state.isDarkMode])

  // Apply focus mode
  useEffect(() => {
    const body = document.body
    if (state.focusMode) {
      body.classList.add('focus-mode')
    } else {
      body.classList.remove('focus-mode')
    }
  }, [state.focusMode])

  const actions = {
    setSection: (section) => dispatch({ type: ActionTypes.SET_SECTION, payload: section }),
    toggleTheme: () => dispatch({ type: ActionTypes.TOGGLE_THEME }),
    toggleSidebar: () => dispatch({ type: ActionTypes.TOGGLE_SIDEBAR }),
    incrementStreak: () => dispatch({ type: ActionTypes.INCREMENT_STREAK }),
    addXP: (amount) => dispatch({ type: ActionTypes.ADD_XP, payload: amount }),
    toggleAIChat: () => dispatch({ type: ActionTypes.TOGGLE_AI_CHAT }),
    toggleFocusMode: () => dispatch({ type: ActionTypes.TOGGLE_FOCUS_MODE }),
    markNotificationRead: (id) => dispatch({ type: ActionTypes.MARK_NOTIFICATION_READ, payload: id })
  }

  return (
    <AppContext.Provider value={{ state, actions }}>
      {children}
    </AppContext.Provider>
  )
}

// Hook
export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}
