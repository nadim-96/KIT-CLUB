import React from 'react'
import { BsTwitterX } from 'react-icons/bs'
import { FaShop, FaSquareFacebook } from 'react-icons/fa6'
import { IoLogoWhatsapp, IoLogoYoutube, IoMdCall } from 'react-icons/io'
import { MdMail } from 'react-icons/md'
import logo from '../Component/logo.jpg'

function Footer() {
  return (
    <div>
        <footer className="footer sm:footer-horizontal bg-neutral text-neutral-content p-10">
   <nav>
    <img
    className='w-20 h-20 mt-6'
    src={logo} alt="Logo" />
    </nav>         
  <nav>
    <h6 className="footer-title">Services</h6>
    <a className="link link-hover">Home Delivery</a>
    <a className="link link-hover">Easy Returns</a>
    <a className="link link-hover">Membership Discounts</a>
    <a className="link link-hover">Print Services Available</a>
  </nav>
  <nav>
    <h6 className="footer-title">Contact</h6>
    <a className="link link-hover flex gap-1 items-center"><IoMdCall className='text-white ' />01715-912487</a>
    <a className="link link-hover flex gap-1 items-center"> <MdMail  className='text-white'/>nadimfahim6@gmail.com</a>
    <a className="link link-hover flex gap-1 items-center"><IoLogoWhatsapp  className='text-white'/>01939-401960</a>
    <a className='link link-hover flex gap-2 items-center' href='https://www.google.com/maps/place/Free+Kick-Game+Station+and+Jersey+Shop/@23.6748391,90.3748662,12.25z/data=!4m7!3m6!1s0x3755b9001fb82e6b:0x4beaadb1a78570c4!4b1!8m2!3d23.7056625!4d90.4192656!16s%2Fg%2F11y9y8n3v1?entry=ttu&g_ep=EgoyMDI1MTExNy4wIKXMDSoASAFQAw%3D%3D'><FaShop className='text-white ' />Gendaria Katherpool , Sutrapur <br />Old Dhaka ,Bangladesh</a>
  </nav>
  <nav>
    <h6 className="footer-title">Sosial Media</h6>
    <a className="link link-hover" href='https://www.facebook.com/profile.php?id=100065107355951'><FaSquareFacebook className='text-white text-2xl' /></a>
    <a className="link link-hover"><IoLogoYoutube className='text-red-600 text-2xl' /></a>
    <a className="link link-hover"><BsTwitterX className='text-white text-2xl' /></a>
    
  </nav>
</footer>
    </div>
  )
}

export default Footer