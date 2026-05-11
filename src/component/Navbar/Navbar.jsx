import React from 'react';
import AuthButtons from './AuthButton';
import MainNavigation from './Navlink';
import SupabaseLogo from './Supabaselogo';

export default function Navbar() {
    return (
        <div className='sticky top-0 z-50 w-full bg-[oklab(0.18268_0.0000083372_0.00000366569/0.95)] backdrop-blur-xs border-b-[0.666667px] border-b-[#2e2e2e]'>
        <div className='flex relative justify-between h-16 mx-auto lg:container lg:px-16 xl:px-20 items-center'>
        <MainNavigation />
        <AuthButtons />
        </div>
        </div>
    )
}