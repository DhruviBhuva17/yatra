import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

export default function Protected({ children, authentication = true }) {

    const navigate = useNavigate()
    const [loader, setLoader] = useState(true)
    const authStatus = useSelector((state) => state.auth.status)
    const isAdmin = useSelector((state) => state.auth.isAdmin)

    useEffect(() => {
        if (authentication) {
            if (!authStatus) {
                isAdmin ? navigate("/")  : navigate("/login")
            }
        } else {
            if (authStatus) {
                isAdmin ? navigate("/admin-dashboard/admin-panel") : navigate("/")
            }
        }
        setLoader(false)
    }, [authStatus, authentication, navigate, isAdmin])

    return loader ? <h1>Loading...</h1> : <>{children}</>
}
