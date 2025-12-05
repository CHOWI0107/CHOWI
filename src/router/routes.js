const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('pages/IndexPage.vue') },

      // 👇 AGREGA TU RUTA AQUÍ DENTRO DEL CHILDREN
      { path: 'cupones/nuevo', component: () => import('pages/CuponCreate.vue') }
    ]
  }
]

export default routes
