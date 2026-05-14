import React, { createContext, useContext, ReactNode } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { authSelector, addUser, removeUser } from '@store/slices/authSlice'

interface AuthContextType {
    userRole: string | null
    user: any
    logout: () => void
    login: (role: 'super_admin' | 'school_admin' | 'teacher') => void
    isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const dispatch = useDispatch()
    const { user } = useSelector(authSelector)

    const userRole = user?.user?.role || null
    const isAuthenticated = !!user

    const login = (role: 'super_admin' | 'school_admin' | 'teacher') => {
        const mockUser = {
            accessToken: true,
            personId: '12345',
            refreshToken: true,
            user: {
                role,
                name: role === 'super_admin' ? 'Super Admin' : role === 'school_admin' ? 'School Admin' : 'Teacher',
                email: `${role}@example.com`
            }
        }
        dispatch(addUser(mockUser))
    }

    const logout = () => {
        dispatch(removeUser())
    }

    return (
        <AuthContext.Provider value={{ userRole, user, logout, login, isAuthenticated }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => {
    const context = useContext(AuthContext)
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}
