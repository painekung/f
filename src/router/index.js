import { createRouter, createWebHistory } from 'vue-router'
import TheLogin from "@/Components/TheLogin.vue"
import TheProduct from "@/Components/TheProduct.vue"
import Mainmenu from '@/Components/Mainmenu.vue'
import PageProduct from '@/Components/PageProduct.vue'
import TheHome from '@/Components/TheHome.vue'
import SearchProducts from '@/Components/SearchProduct.vue'
import TheRegister from '@/Components/TheRegister.vue'
import PageMember from '@/Components/PageMember.vue'
import ProductShow from '@/Components/ProductShow.vue'
import CartShow from '@/Components/CartShow.vue'
import CartList from '@/Components/CartList.vue'


const routes = [

    {
        path:'/product',
        name:'product',
        component: TheProduct
    },
   
    {
        path:'/login',
        name:'login',
        component: TheLogin
    }
    ,{
        path:'/mainmenu',
        name:'mainmenu',
        component:Mainmenu
    }
    ,{
        path:'/pageproduct',
        name:'pageproduct',
        component:PageProduct
    },
    {
        path:'/thehome',
        name:'thehome',
        component:TheHome
    },
        {
        // กำหนดว่า route นี้รับ parameter ต้องระบุให้ตรงกันด้วย
        path:'/cartShow/:cartId',
        name:'CartShow',
        component:CartShow
    },
   {
        path:'/cartList/',
        name:'CartList',
        component:CartList
    },

    {
        path:'/searchproduct',
        name:'searchproduct',
        component:SearchProducts
    },
    {
        path:'/pagemember',
        name:'pagemember',
        component:PageMember
    },
    {
        path:'/register',
        name:'theregister',
        component:TheRegister
    },
        {
        // กำหนดว่า route นี้รับ parameter ต้องระบุให้ตรงกันด้วย
        path:'/ProductShow/:pdId',
        name:'ProductShow',
        component:ProductShow
    }

]

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: routes
})

export default router