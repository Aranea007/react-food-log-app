import React from 'react'
import FooterSAU from './../components/FoodterSAU'
import burger from './../assets/burger.png'
import { useState } from 'react'
import Swal from 'sweetalert2'
import { useNavigate } from 'react-router-dom'

export default function Home() {
  const navigate = useNavigate()

  //สร้างstate
  //[ชื่อstate,ฟังก์ชั่นสำหรับอัปเดตค่า state] = useState(ค่าเริ่มต้น)
  const [secureCode, setSecureCode] = useState('')

  //ฟังก์ชั่นตรวจสอบsecurecode เพื่อเปิดไปยังหน้า /showallfood
  const handleAccessClick = () => {
    //Validate UI
    if (secureCode === '') {
      //ว่างจริงแสดงข้อความเตือน
      //alert ('กรุณาป้อน Secure Code ก่อนเข้าใช้งาน' ง่ายแต่ไม่สวย)
      Swal.fire({
        icon: 'warning',
        title: 'คำเตือน',
        text: 'กรุณาป้อน Secure Code ก่อนเข้าใช้งาน',
        confirmButtonText: 'ตกลง'
      })
      return
    }

    //ตรวจสอบว่า secureCode ตรงกับ "SAU" ถ้าใช่ให้เปิดหน้า /showallfood
    if (secureCode.toUpperCase() === 'SAU') {
      //เปิดหน้า /showallfood
      navigate('showallfood')
    } else {
      //แสดงข้อความ secure code ไม่ถูกต้อง
      Swal.fire({
        icon: 'warning',
        title: 'คำเตือน',
        text: 'Secure Code ไม่ถูกต้อง',
        confirmButtonText: 'ตกลง'
      })
    }
  }

  return (
    <>
      {/*รายละเอียดของหน้าหลัก*/}
      <div className='w-3/5 mx-auto flex flex-col items-center
                      border border-gray-300 rounded p-10 mt-30'>
        {/*แสดงรูปlogo*/}
        <img src={burger} alt='logo' className='w-30' />

        {/*แสดงชื่อเว็บ*/}
        <h1 className='text-2xl mt-5 font-bold text-blue-500'>
          Food Log App (การกินของฉัน)
        </h1>

        {/*ป้อน Secure Code*/}
        <input value={secureCode}
          onChange={(e) => setSecureCode(e.target.value)}
          type="text" placeholder='Secure Code: ????'
          className='w-[250px] border mt-5 p-2 rounded-md' />

        {/*ปุ่มกดเข้าใช้งานเว็บ*/}
        <button onClick={handleAccessClick}
          className='w-[250px] bg-green-500 mt-5 text-white p-2
                           rounded-md cursor-pointer hover:bg-green-700'>
          เข้าใช้งาน
        </button>
      </div>

      {/*Footer*/}
      <FooterSAU />
    </>
  )
}
