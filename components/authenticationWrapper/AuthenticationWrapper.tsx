"use client";

import userSession from '@/store/store';
import { Loader } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation'
import React, { useEffect } from 'react'

const publicRoutes = ['/login', '/register'];


const AuthenticationWrapper = ({ children }: { children: React.ReactNode }) => {
    const router = useRouter();
    const path = usePathname();
    const accessToken = userSession(state => state.accessToken);
    const hydrated = userSession(state => state.hydrated);

    useEffect(() => {
        if (hydrated) {
            if (!accessToken && !publicRoutes.includes(path)) {
                router.push('/login');
            }
        }
    }, [accessToken, path, router, hydrated])

    if (!hydrated) {
        return (
            <div className='flex items-center justify-center w-screen h-[100dvh]'>
                <Loader className='animate-spin w-[60px] h-[60px]' />
            </div>
        )
    }

    return (
        <>
            {children}
        </>
    )
}

export default AuthenticationWrapper
