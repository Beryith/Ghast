"use client"
import { UserButton, useUser } from '@clerk/nextjs'
import { BookText, Ghost, Icon, LayoutDashboard, Menu, X } from 'lucide-react'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { checkAndAddUser } from '../server'

const Links = [
    { href: "/", label: "Tableau de bord", icon: LayoutDashboard },
    { href: "/documentations", label: "Documentations", icon: BookText },
]

const NavLinks = ({
    className = "btn btn-primary btn-soft btn-sm rounded-field",
} : {
    className?: string
}) => (
    <>
        {Links.map(({href, label, icon : Icon}) => (
            <Link key={href} href={href} className={className}>
                <Icon className='w-4 h-4'/>
                {label}
            </Link>
        ))}
    </>
)
const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)
    const {user} = useUser()

    useEffect(() => {
        if (user && user.primaryEmailAddress?.emailAddress && user.fullName) {
            checkAndAddUser(user.primaryEmailAddress?.emailAddress , user.fullName)
        }
    } , [user])
    return (
        <header className='bg-base-300 shadow'>
            <div className='px-5 md:px-[10%] flex justify-between items-center h-16'>
                <div className='flex items-center gap-2'>
                    <Ghost className='w-6 h-6 text-primary'/>
                    <span className='font-mono font-semibold text-lg text-primary'>Ghast_</span>
                </div>
                <div className='hidden md:flex gap-4 items-center'>
                    <NavLinks/>
                </div>
                <div className='flex gap-2 items-center'>
                    <UserButton/>
                    <button onClick={() => setIsOpen(!isOpen)} className='md:hidden btn btn-primary btn-soft btn-sm rounded-field'>
                        {isOpen ? <X className='w-5 h-5'/> : <Menu className='w-5 h-5'/>} 
                    </button>
                </div>
            </div>
            {isOpen && (
                <div className='md:hidden flex flex-col bg-base-300 shadow-inner py-2 p-4 space-y-2'>
                    <NavLinks/>
                </div>
            )}
        </header>
    )
}

export default Navbar