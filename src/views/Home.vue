<template>
  <div class="max-w-4xl mx-auto animate-fade-in-up">
    <!-- Resume Test Banner -->
    <div v-if="showResumeTest" 
         class="mb-6 animate-bounce-in">
      <Card class="border-orange-200 bg-orange-50 dark:border-orange-800 dark:bg-orange-950">
        <CardContent class="p-4 sm:p-6">
          <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-3 sm:space-y-0">
            <div class="flex items-start space-x-3">
              <div class="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                <Clock class="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 class="font-semibold text-orange-900 dark:text-orange-100">
                  Teste em Andamento
                </h3>
                <p class="text-sm text-orange-700 dark:text-orange-300">
                  Você respondeu {{ testStore.totalAnswers }} de 36 perguntas
                </p>
                <p class="text-xs text-orange-600 dark:text-orange-400 mt-1">
                  Pergunta atual: {{ testStore.currentQuestionIndex + 1 }} - {{ getCurrentLayerName() }}
                </p>
              </div>
            </div>
            <div class="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
              <Button @click="continueTest" class="w-full sm:w-auto">
                <Play class="mr-2 h-4 w-4" />
                Continuar
              </Button>
              <Button @click="restartFromHome" variant="outline" class="w-full sm:w-auto">
                <RotateCcw class="mr-2 h-4 w-4" />
                Recomeçar
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>

    <!-- Completed Test Banner -->
    <div v-if="showCompletedTest" 
         class="mb-6 animate-bounce-in">
      <Card class="border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950">
        <CardContent class="p-4 sm:p-6">
          <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-3 sm:space-y-0">
            <div class="flex items-start space-x-3">
              <div class="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle class="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 class="font-semibold text-green-900 dark:text-green-100">
                  Teste Concluído!
                </h3>
                <p class="text-sm text-green-700 dark:text-green-300">
                  Você completou todas as 36 perguntas
                </p>
                <p class="text-xs text-green-600 dark:text-green-400 mt-1">
                  Tempo total: {{ testStore.testDuration }} minutos
                </p>
              </div>
            </div>
            <div class="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
              <Button @click="viewResults" class="w-full sm:w-auto">
                <BarChart3 class="mr-2 h-4 w-4" />
                Ver Resultados
              </Button>
              <Button @click="restartFromHome" variant="outline" class="w-full sm:w-auto">
                <RotateCcw class="mr-2 h-4 w-4" />
                Novo Teste
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>

    <!-- Main Card -->
    <Card class="mb-6 sm:mb-8 animate-scale-in">
      <CardHeader class="text-center p-4 sm:p-6">
        <div class="mb-4">
          <div class="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center mx-auto mb-4">
            <Brain class="h-8 w-8 sm:h-10 sm:w-10 text-primary-foreground" />
          </div>
        </div>
        <h2 class="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">
          Bem-vindo ao Teste das 12 Camadas da Personalidade
        </h2>
        <p class="text-base sm:text-lg text-muted-foreground">
          Descubra qual camada da personalidade é mais dominante em você através de 36 perguntas cuidadosamente elaboradas.
        </p>
      </CardHeader>
      
      <CardContent class="p-4 sm:p-6">
        <div class="space-y-6">
          <!-- How it works -->
          <div class="animate-slide-in-right">
            <h3 class="text-lg sm:text-xl font-semibold mb-3">Como funciona o teste:</h3>
            <div class="grid gap-3 sm:gap-4">
              <div v-for="(step, index) in steps" :key="index" 
                   class="flex items-start space-x-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                <div class="w-6 h-6 sm:w-7 sm:h-7 bg-primary text-primary-foreground rounded-full text-xs sm:text-sm flex items-center justify-center flex-shrink-0 font-medium">
                  {{ index + 1 }}
                </div>
                <p class="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {{ step }}
                </p>
              </div>
            </div>
          </div>
          
          <!-- Layers overview -->
          <div class="animate-slide-in-left">
            <div class="bg-muted/30 p-4 sm:p-6 rounded-lg">
              <h4 class="font-semibold mb-3 sm:mb-4 flex items-center">
                <Layers class="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                As 12 Camadas da Personalidade:
              </h4>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                <div v-for="layer in layers" :key="layer.id" 
                     class="flex items-center space-x-2 p-2 rounded hover:bg-background/50 transition-colors">
                  <span class="w-6 text-center font-medium text-primary text-sm">{{ layer.id }}.</span>
                  <span class="text-sm text-muted-foreground">{{ layer.name }}</span>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Start button -->
          <div class="text-center pt-4 animate-bounce-in">
            <Button @click="startTest" size="lg" class="w-full sm:w-auto px-8 py-3 text-base font-medium">
              <Sparkles class="mr-2 h-5 w-5" />
              {{ showResumeTest || showCompletedTest ? 'Iniciar Novo Teste' : 'Iniciar Teste' }}
              <ChevronRight class="ml-2 h-5 w-5" />
            </Button>
            <p class="text-xs sm:text-sm text-muted-foreground mt-3">
              ⏱️ Tempo estimado: 10-15 minutos
            </p>
          </div>
        </div>
      </CardContent>
    </Card>

    <!-- Features -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 animate-fade-in">
      <Card v-for="(feature, index) in features" :key="index" 
            class="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
        <CardContent class="p-4 sm:p-6 text-center">
          <div class="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
            <component :is="feature.icon" class="h-6 w-6 text-primary" />
          </div>
          <h3 class="font-semibold mb-2 text-sm sm:text-base">{{ feature.title }}</h3>
          <p class="text-xs sm:text-sm text-muted-foreground">{{ feature.description }}</p>
        </CardContent>
      </Card>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { 
  ChevronRight, 
  Brain, 
  Layers, 
  Sparkles, 
  Clock, 
  Play,
  Shield,
  BarChart3,
  Download,
  Smartphone,
  Zap,
  Heart,
  RotateCcw,
  CheckCircle
} from 'lucide-vue-next'
import { useTestStore } from '../stores/test'
import Card from '../components/ui/Card.vue'
import CardHeader from '../components/ui/CardHeader.vue'
import CardContent from '../components/ui/CardContent.vue'
import Button from '../components/ui/Button.vue'
import { layers } from '../data/questions'

const router = useRouter()
const testStore = useTestStore()

const showResumeTest = computed(() => {
  return testStore.hasAnswers && !testStore.isTestCompleted && testStore.totalAnswers < 36
})

const showCompletedTest = computed(() => {
  return testStore.isTestCompleted && testStore.totalAnswers === 36
})

const getCurrentLayerName = () => {
  if (testStore.currentQuestion) {
    return testStore.getCurrentLayer()?.name || ''
  }
  return ''
}

const steps = [
  'Você responderá 36 perguntas, divididas em 12 camadas com 3 perguntas cada',
  'Para cada pergunta, escolha uma opção de 1 a 5 (Nunca, Raramente, Às vezes, Frequentemente, Sempre)',
  'Você pode voltar para revisar suas respostas anteriores',
  'Ao final, você verá um dashboard com seus resultados e dicas de desenvolvimento'
]

const features = [
  {
    icon: Shield,
    title: 'Privacidade Total',
    description: 'Seus dados ficam apenas no seu dispositivo'
  },
  {
    icon: BarChart3,
    title: 'Análise Detalhada',
    description: 'Dashboard completo com gráficos e insights'
  },
  {
    icon: Download,
    title: 'Exportação PDF',
    description: 'Baixe seus resultados em alta qualidade'
  },
  {
    icon: Smartphone,
    title: 'Mobile First',
    description: 'Otimizado para celulares e tablets'
  },
  {
    icon: Zap,
    title: 'Rápido e Eficiente',
    description: 'Interface moderna e responsiva'
  },
  {
    icon: Heart,
    title: 'Autoconhecimento',
    description: 'Dicas práticas para desenvolvimento pessoal'
  }
]

const startTest = () => {
  testStore.startTest()
  router.push('/test')
}

const continueTest = () => {
  router.push('/test')
}

const viewResults = () => {
  router.push('/results')
}

const restartFromHome = () => {
  if (confirm('Tem certeza que deseja iniciar uma nova avaliação? Todos os dados atuais serão perdidos.')) {
    testStore.resetTest()
    // Stay on home page after reset
  }
}
</script> 