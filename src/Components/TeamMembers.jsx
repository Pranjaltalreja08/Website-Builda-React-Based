import React from 'react'
import SectionBadge from './SectionBadge'
import Button from './Button'
import FourRows from './FourR'




const TeamMembers = () => {
  return (
    <section className=" bg-[#F3F5F6]">
    <div className='flex justify-center'>
        
       <div>
        <FourRows
        BadgeText="team members"
        Title="Our Team Member"
        Text="We are a real estate firm with over 20 years of expertise, 
        We provide amazing locations to our partners and clients."
        ShowMemberCard={true}
        />
       </div>
    </div>
    </section>
  )
}

export default TeamMembers
