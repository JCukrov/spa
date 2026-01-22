import { createRouter, createWebHistory } from 'vue-router'

import Home from '@/pages/Home.vue'
import CardDetail from '../pages/CardDetail.vue'

const NotFound = () => import('../pages/NotFound.vue')    //11. Async data b) Lazy loading komponenti - ucitava se tek kad je potrebno

const routes = [
  {path:'/', component: Home},
  {path:'/card/:id', component: CardDetail},
  {path:'/:pathMatch(.*)*', component: NotFound}          //7. Routing - 404 stranica za sve nedefinirane putanje
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: routes,
})

export default router
