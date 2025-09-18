<template>
    <h1>ยินดีต้อนรับสู่ร้านค้ามหาวิทยาลัยเกษตรศาสตร์ศรีราชา</h1>
    <div v-for="(pd,pdId) in products" :key="pdId" class="box col-lg-4 col-md-6 col-sm-12">
    <div class="card mt-3" style="width: 18rem;background-color: white;">
        <img :src="`http://localhost:4000/img_pd/${pd.pdId}.jpg`" class="card-img-top p-2" alt="...">
        <div class="card-body">
            <h5 class="card-title">{{ pd.pdName }}</h5>
            <p class="card-text">{{ pd.brand?.brandName || "ไม่ระบุยี่ห้อ"}} - {{ pd.pdPrice }} บาท</p>
            <a href="#" class="btn btn-primary">Go somewhere</a>
        </div>
    </div>
</div>
</template>

<script setup>
import axios from 'axios';
import { onMounted, ref } from 'vue'; // import function ref มาจาก vue
const products = ref([]);

onMounted(async ()=>{
        await axios.get(`http://localhost:4000/products/three`)
        .then((res=>{
            products.value=res.data;
            console.log(res.data);
        }))
        .catch(err=>console.log(err.message))
})

</script>

<style scoped>

.card{
    margin: 20px;
    

}
.box{
    display: inline-block;
}

</style>