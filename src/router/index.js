import { createRouter, createWebHistory } from 'vue-router'
import TheLogin from "@/Components/TheLogin.vue"
import TheProduct from "@/Components/TheProduct.vue"
import Mainmenu from '@/Components/Mainmenu.vue'
import PageProduct from '@/Components/PageProduct.vue'
import TheHome from '@/Components/TheHome.vue'
import SearchProducts from '@/Components/SearchProduct.vue'
import TheRegister from '@/Components/TheRegister.vue'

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
        path:'/searchproduct',
        name:'searchproduct',
        component:SearchProducts
    },
    {
        path:'/register',
        name:'theregister',
        component:TheRegister
    }
]

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: routes
})

export default router