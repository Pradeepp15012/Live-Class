import React from 'react'
import { useAuth } from '../../context/AuthContext'

const HeroSection = () => {
  const { isAuthenticated } = useAuth();
  return (
    <section className='relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 overflow-hidden'>
      hero section
    </section>
  )
}

export default HeroSection
