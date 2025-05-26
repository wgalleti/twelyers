<template>
  <div class="min-h-screen bg-background flex flex-col">
    <header class="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div class="container mx-auto px-4 py-3 sm:py-4 flex justify-between items-center">
        <div class="flex items-center space-x-2">
          <div class="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span class="text-primary-foreground font-bold text-sm">12</span>
          </div>
          <h1 class="text-lg sm:text-xl md:text-2xl font-semibold text-foreground leading-tight">
            <span class="hidden sm:inline">Teste das 12 Camadas da Personalidade</span>
            <span class="sm:hidden">12 Camadas</span>
          </h1>
        </div>
        <div class="flex items-center space-x-2">
          <Button
            v-if="showNewTestButton"
            @click="handleNewTest"
            variant="outline"
            size="sm"
            class="hidden sm:flex"
          >
            <RotateCcw class="mr-2 h-4 w-4" />
            Nova Avaliação
          </Button>
          <Button
            v-if="showNewTestButton"
            @click="handleNewTest"
            variant="outline"
            size="icon"
            class="sm:hidden h-8 w-8"
          >
            <RotateCcw class="h-4 w-4" />
          </Button>
          <ThemeToggle />
        </div>
      </div>
    </header>
    
    <main class="container mx-auto px-4 py-4 sm:py-6 md:py-8 flex-1">
      <router-view v-slot="{ Component, route }">
        <Transition name="fade" mode="out-in">
          <Suspense>
            <template #default>
              <component :is="Component" :key="route.path" />
            </template>
            <template #fallback>
              <LoadingSpinner :message="getLoadingMessage(route.name)" />
            </template>
          </Suspense>
        </Transition>
      </router-view>
    </main>

    <!-- Footer -->
    <footer class="border-t bg-muted/30 mt-auto">
      <div class="container mx-auto px-4 py-6 sm:py-8">
        <div class="flex flex-col items-center space-y-4">
          <!-- Developer Info -->
          <div class="flex items-center space-x-3">
            <div class="w-10 h-10 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center">
              <Code class="h-5 w-5 text-primary-foreground" />
            </div>
            <div class="text-center sm:text-left">
              <p class="text-sm font-medium text-foreground">
                Desenvolvido por <span class="font-bold text-primary">William Gallëti Tech</span>
              </p>
              <p class="text-xs text-muted-foreground">
                Soluções em tecnologia e desenvolvimento web
              </p>
            </div>
          </div>

          <!-- Contact Info -->
          <div class="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
            <a 
              href="https://wa.me/5565999448004" 
              target="_blank" 
              rel="noopener noreferrer"
              class="flex items-center space-x-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors duration-200 hover:scale-105 transform"
            >
              <MessageCircle class="h-4 w-4" />
              <span class="text-sm font-medium">WhatsApp</span>
              <span class="text-sm">+55 65 99944-8004</span>
            </a>
            
            <div class="flex items-center space-x-4 text-xs text-muted-foreground">
              <span class="flex items-center">
                <Calendar class="mr-1 h-3 w-3" />
                {{ new Date().getFullYear() }}
              </span>
              <span class="flex items-center">
                <Shield class="mr-1 h-3 w-3" />
                Dados seguros
              </span>
              <span class="flex items-center">
                <Heart class="mr-1 h-3 w-3" />
                Feito com carinho
              </span>
            </div>
          </div>

          <!-- Copyright -->
          <div class="text-center pt-4 border-t border-border/50 w-full">
            <p class="text-xs text-muted-foreground">
              © {{ new Date().getFullYear() }} William Gallëti Tech. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { RotateCcw, Code, MessageCircle, Calendar, Shield, Heart } from 'lucide-vue-next'
import { useTestStore } from './stores/test'
import ThemeToggle from './components/ThemeToggle.vue'
import Button from './components/ui/Button.vue'
import Transition from './components/ui/Transition.vue'
import LoadingSpinner from './components/ui/LoadingSpinner.vue'

const route = useRoute()
const router = useRouter()
const testStore = useTestStore()

const showNewTestButton = computed(() => {
  return route.name === 'Test' || route.name === 'Results'
})

const getLoadingMessage = (routeName) => {
  switch (routeName) {
    case 'Test':
      return 'Carregando perguntas...'
    case 'Results':
      return 'Preparando resultados...'
    default:
      return 'Carregando...'
  }
}

const handleNewTest = () => {
  if (confirm('Tem certeza que deseja iniciar uma nova avaliação? Todos os dados atuais serão perdidos.')) {
    testStore.resetTest()
    router.push('/')
  }
}
</script>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style> 