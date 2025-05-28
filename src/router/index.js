import { createRouter, createWebHistory } from 'vue-router'

// Lazy loading dos componentes para code splitting
const Home = () => import(/* webpackChunkName: "home" */ '../views/Home.vue')
const Test = () => import(/* webpackChunkName: "test" */ '../views/Test.vue')
const Results = () => import(/* webpackChunkName: "results" */ '../views/Results.vue')

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: {
      title: 'Início - Teste das 12 Camadas da Personalidade'
    }
  },
  {
    path: '/test',
    name: 'Test',
    component: Test,
    meta: {
      title: 'Teste - 12 Camadas da Personalidade'
    }
  },
  {
    path: '/results',
    name: 'Results',
    component: Results,
    meta: {
      title: 'Resultados - 12 Camadas da Personalidade'
    }
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

// Navigation guard for intelligent redirection
router.beforeEach((to, from, next) => {
  // Update document title
  if (to.meta.title) {
    document.title = to.meta.title
  }
  
  // Get test data from localStorage
  const testData = localStorage.getItem('personality-test')
  
  if (testData) {
    try {
      const parsedData = JSON.parse(testData)
      const answers = parsedData.answers || {}
      const isTestCompleted = parsedData.isTestCompleted || false
      const totalAnswers = Object.keys(answers).length
      
      // If accessing home page and test has progress
      if (to.name === 'Home') {
        if (isTestCompleted && totalAnswers === 36) {
          // Test completed, redirect to results
          next('/results')
          return
        } else if (totalAnswers > 0) {
          // Test in progress, redirect to test
          next('/test')
          return
        }
      }
      
      // If accessing results but test not completed
      if (to.name === 'Results' && (!isTestCompleted || totalAnswers < 36)) {
        if (totalAnswers > 0) {
          // Has some answers, redirect to test
          next('/test')
          return
        } else {
          // No answers, redirect to home
          next('/')
          return
        }
      }
      
      // If accessing test but test is already completed
      if (to.name === 'Test' && isTestCompleted && totalAnswers === 36) {
        next('/results')
        return
      }
      
    } catch (error) {
      console.error('Error parsing test data:', error)
      // If there's an error parsing, clear the data and go to home
      localStorage.removeItem('personality-test')
    }
  }
  
  // Default behavior - continue to intended route
  next()
})

export default router 