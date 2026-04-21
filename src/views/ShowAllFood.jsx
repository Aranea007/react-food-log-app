import React from 'react'
import FoodterSAU from './../components/FoodterSAU'
import burger from './../assets/burger.png'
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import supabase from './../services/supabaseClient'
import Swal from 'sweetalert2'

export default function ShowAllFood() {
  //สร้างตัวแปรประเภท state เพื่อเก็บข้อมูลการกินทั้งหมดที่ดึงมาจากsupabase
  const [foods, setFoods] = useState([])


  useEffect(() => {
    //ฟังก์ชั่นดึงข้อมูลการกินทั้งหมดจาก supabase
    const fetchFood = async () => {
      //โค้ดดึงข้อมูลจาก Supabase
      const { data, error } = await supabase.from('food_tb').select('*')

      //ตรวจสอบว่ามี error หรือไหม
      if (error) {
        Swal.fire({
          icon: 'error',
          title: 'เกิดข้อผิดพลาด',
          text: 'ไม่สามารถดึงข้อมูลการกินได้ กรุณาลองใหม่อีกครั้ง',
        })

        return
      }

      //กรณีไม่มี error เราจะเอาข้อมูลไปเก็บไว้ในตัวแปรประเภท state เพื่อเอาไปใช้กับการแสดงผลในตาราง
      setFoods(data)
    }

    // เรียกใช้ฟังก์ชั่นดึงข้อมูลให้ทำงาน
    fetchFood()
  }, [])


  //ฟังก์ชั่นลบข้อมูลการกินออกจาก food_tb และลบไฟท์ออกจาก food_bk
  const handleDeleteFoodClick = async (id, food_image_url) => {
    //ถามผู้ใช้เพื่อยืนยันการลบ
    if (confirm('คุณต้องการลบข้อมูลการกินนี้หรือไม่')) {
      //ลบข้อมูลออกจาก food_tb
      const { error: deleteError } = await supabase.from('food_tb')
                                              .delete()
                                              .eq('id', id)//เงื่อนไขในการลบข้อมูล
      if(deleteError) {
        alert('พบปัญหาในการลบข้อมูล กรุณาลองใหม่อีกครั้ง')
        return
      }

      //ลบข้อมูลออกจาก food_bk
      //จากที่อยู่ของรูป ตัดให้เหลือชื่อไฟล์เท่านั้น
      const fileName = food_image_url.split('/').pop() //pop มองจากข้างหลังมองจนกว่าจะเจอ / แล้วตัด
      const { error: deleteImageError } = await supabase.storage
                                              .from('food_bk')
                                              .remove([fileName]) //ลบไฟล์ออกจาก food_bk
      if(deleteImageError) {
        alert('พบปัญหาในการลบไฟล์ข้อมูล กรุณาลองใหม่อีกครั้ง')
        return
      }

      //แสดงข้อความแจ้งผู้ใช้
      alert('ลบข้อมูลการกินเรียบร้อยแล้ว')

      //อัพเดตตาราง  
      setFoods(foods.filter(food => food.id !== id))
    }



  }


  return (
    <>
      {/*ส่วนของรานละเอียดของหน้าแสดงข้อมูลการกินทั้งหมด*/}
      <div className='w-3/5 mx-auto flex flex-col items-center
                          border border-gray-300 rounded p-10 mt-30'>

        {/*แสดงรูปlogo*/}
        <img src={burger} alt='logo' className='w-30' />

        {/*แสดงชื่อเว็บ*/}
        <h1 className='text-2xl mt-5 font-bold text-blue-500'>
          Food Log App (การกินของฉัน)
        </h1>
        <h1 className='text-2xl mt-5 font-bold text-blue-500'>
          🍔🍟🍕ข้อมูลการกินทั้งหมด🌭🧀🥐
        </h1>

        {/*ส่วนปุ่มเพิ่มข้อมูลอยู่ด้านขวา*/}
        <div className='w-full mt-5 flex justify-end'>
          <Link to='/addfood' className='p-2 bg-green-500 text-white
                                        rounded hover:bg-green-600'>
            เพิ่มข้อมูลการกิน
          </Link>
        </div>

        {/*ส่วนของตารางแสดงข้อมูลที่ดึงมาจาก Supabase*/}
        <div className='w-full mt-5'>
          <table className='w-full border border-gray-600 text-sm'>
            <thead className='bg-gray-100'>
              <tr>
                <th className='p-2 border border-gray-600'>รูป</th>
                <th className='p-2 border border-gray-600'>กินอะไร</th>
                <th className='p-2 border border-gray-600'>กินที่ไหน</th>
                <th className='p-2 border border-gray-600'>กินกับใคร</th>
                <th className='p-2 border border-gray-600'>กินไปเท่าไหร่</th>
                <th className='p-2 border border-gray-600'>ACTION</th>
              </tr>
            </thead>
            <tbody>
              {
                foods.map((item) => (
                  <tr key={item.id}>
                    <td className='p-2 border border-gray-600'> <img src={item.food_image_url} className='w-20 h-20 mx-auto' /> </td>
                    <td className='p-2 border border-gray-600 text-center'>{item.food_name}</td>
                    <td className='p-2 border border-gray-600 text-center'>{item.food_where}</td>
                    <td className='p-2 border border-gray-600 text-center'>{item.food_person}</td>
                    <td className='p-2 border border-gray-600 text-right'>{item.food_pay}</td>
                    <td className='p-2 border border-gray-600 text-center'>
                      {/* ใช้  back tick `` */}
                      <Link to={`/editfood/${item.id}`} className='text-green-500 hover:text-green-700'>
                        แก้ไข
                      </Link>
                      {''} | {''} {/* {''} = เป็นการใส่ช่องว่าง*/}
                      <button onClick={() => handleDeleteFoodClick(item.id, item.food_image_url)}
                        className='text-red-500 hover:text-red-700 cursor-pointer'>
                        ลบ
                      </button>
                    </td>
                  </tr>
                ))
              }
            </tbody>
          </table>
        </div>

{/*ออกจากการทำงาน กลับไปหน้า HOME*/}
<Link to={'/'} className='mt-10 text-blue-500 hover:text-blue-700'>
    ออกจากการทำงาน
</Link>
      </div>

      {/*Footer*/}
      <FoodterSAU />
    </>
  )
}
