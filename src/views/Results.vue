<template>
  <div class="max-w-6xl mx-auto">
    <div v-if="!testStore.isTestCompleted && !testStore.hasAnswers" 
         class="text-center py-12 animate-fade-in">
      <div class="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
        <AlertCircle class="h-8 w-8 text-muted-foreground" />
      </div>
      <h2 class="text-xl sm:text-2xl font-bold mb-4">Nenhum resultado encontrado</h2>
      <p class="text-muted-foreground mb-6">Você precisa completar o teste primeiro.</p>
      <Button @click="$router.push('/')">
        <Home class="mr-2 h-4 w-4" />
        Voltar ao Início
      </Button>
    </div>

    <div v-else class="space-y-6 sm:space-y-8">
      <!-- PDF Version (Hidden) -->
      <div id="pdf-results-container" ref="pdfContainer" class="pdf-version" style="display: none; position: absolute; left: -9999px; top: -9999px; width: 794px; background: white; padding: 40px; font-family: 'Poppins', sans-serif;">
        <!-- PDF Header -->
        <div class="text-center mb-8">
          <div class="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6" style="background: linear-gradient(135deg, #3b82f6, #1d4ed8);">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
              <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/>
              <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/>
              <path d="M4 22h16"/>
              <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/>
              <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/>
              <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>
            </svg>
          </div>
          <h1 style="font-size: 32px; font-weight: bold; color: #1f2937; margin-bottom: 8px;">
            Teste das 12 Camadas da Personalidade
          </h1>
          <h2 style="font-size: 24px; font-weight: 600; color: #374151; margin-bottom: 16px;">
            Seus Resultados Pessoais
          </h2>
          <div style="display: flex; justify-content: center; gap: 24px; font-size: 14px; color: #6b7280; margin-bottom: 8px;">
            <span>⏱️ Tempo: {{ testStore.testDuration }} minutos</span>
            <span>📅 Data: {{ new Date().toLocaleDateString('pt-BR') }}</span>
          </div>
        </div>

        <!-- PDF Dominant Layer -->
        <div style="border: 2px solid #3b82f6; border-radius: 12px; padding: 32px; margin-bottom: 32px; background: #f8fafc;">
          <div class="text-center">
            <div style="width: 80px; height: 80px; background: linear-gradient(135deg, #3b82f6, #1d4ed8); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 16px;">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
                <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/>
                <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/>
                <path d="M4 22h16"/>
                <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/>
                <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/>
                <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>
              </svg>
            </div>
            <div style="font-size: 14px; color: #6b7280; margin-bottom: 8px;">🏆 Camada Dominante</div>
            <h3 style="font-size: 28px; font-weight: bold; color: #3b82f6; margin-bottom: 12px;">
              {{ testStore.dominantLayer.name }}
            </h3>
            <div style="font-size: 20px; font-weight: 600; color: #1f2937; margin-bottom: 20px;">
              Pontuação: {{ testStore.layerScores[testStore.dominantLayer.id] }}/15
            </div>
            <p style="font-size: 16px; line-height: 1.6; color: #4b5563; margin-bottom: 24px; text-align: center;">
              {{ testStore.dominantLayer.description }}
            </p>
            <div style="background: #e0f2fe; padding: 20px; border-radius: 8px; border-left: 4px solid #3b82f6;">
              <h4 style="font-size: 16px; font-weight: 600; color: #1f2937; margin-bottom: 8px; display: flex; align-items: center;">
                💡 Dica para Superação
              </h4>
              <p style="font-size: 14px; line-height: 1.6; color: #374151;">{{ testStore.dominantLayer.overcomeTip }}</p>
            </div>
          </div>
        </div>

        <!-- PDF Top 3 Layers -->
        <div style="margin-bottom: 32px;">
          <h3 style="font-size: 20px; font-weight: 600; color: #1f2937; margin-bottom: 20px; text-align: center;">
            🥇 Top 3 Camadas
          </h3>
          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px;">
            <div v-for="(layer, index) in testStore.topThreeLayers" :key="layer.id" 
                 :style="{
                   border: `2px solid ${index === 0 ? '#3b82f6' : index === 1 ? '#eab308' : '#f97316'}`,
                   borderRadius: '8px',
                   padding: '20px',
                   textAlign: 'center',
                   background: '#ffffff'
                 }">
              <div :style="{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 12px',
                color: 'white',
                fontWeight: 'bold',
                fontSize: '14px',
                background: index === 0 ? '#3b82f6' : index === 1 ? '#eab308' : '#f97316'
              }">
                {{ index + 1 }}
              </div>
              <div style="font-size: 12px; color: #6b7280; margin-bottom: 8px;">{{ index + 1 }}ª Posição</div>
              <h4 style="font-size: 14px; font-weight: 600; color: #1f2937; margin-bottom: 8px; line-height: 1.3;">{{ layer.name }}</h4>
              <div style="font-size: 18px; font-weight: bold; color: #1f2937;">{{ testStore.layerScores[layer.id] }}/15</div>
            </div>
          </div>
        </div>

        <!-- PDF Chart Section -->
        <div style="border: 1px solid #e5e7eb; border-radius: 8px; padding: 24px; background: #ffffff;">
          <h3 style="font-size: 20px; font-weight: 600; color: #1f2937; margin-bottom: 24px; text-align: center;">
            📊 Pontuação Detalhada por Camada
          </h3>
          <div style="display: grid; gap: 16px;">
            <div v-for="layer in layers" :key="layer.id" 
                 style="display: flex; align-items: center; gap: 16px; padding: 12px; border-radius: 6px; background: #f9fafb;">
              <div style="width: 32px; text-align: center; font-weight: 600; color: #374151; font-size: 14px;">{{ layer.id }}</div>
              <div style="flex: 1;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                  <span style="font-size: 14px; font-weight: 500; color: #1f2937;">{{ layer.name }}</span>
                  <span style="font-size: 14px; color: #6b7280; font-weight: 500;">
                    {{ testStore.layerScores[layer.id] }}/15
                  </span>
                </div>
                <div style="width: 100%; height: 8px; background: #e5e7eb; border-radius: 4px; overflow: hidden;">
                  <div 
                    :style="{
                      height: '100%',
                      width: `${(testStore.layerScores[layer.id] / 15) * 100}%`,
                      background: getBarColorForPDF(layer.id),
                      borderRadius: '4px',
                      transition: 'width 0.3s ease'
                    }"
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- PDF Footer -->
        <div style="margin-top: 40px; text-align: center; padding-top: 20px; border-top: 1px solid #e5e7eb;">
          <div style="margin-bottom: 16px;">
            <p style="font-size: 14px; color: #374151; font-weight: 600; margin-bottom: 4px;">
              Desenvolvido por William Gallëti Tech
            </p>
            <p style="font-size: 12px; color: #6b7280; margin-bottom: 8px;">
              Soluções em tecnologia e desenvolvimento web
            </p>
            <p style="font-size: 12px; color: #059669; font-weight: 500;">
              📱 WhatsApp: +55 65 99944-8004
            </p>
          </div>
          <p style="font-size: 12px; color: #6b7280;">
            Teste das 12 Camadas da Personalidade - Gerado em {{ new Date().toLocaleDateString('pt-BR') }}
          </p>
          <p style="font-size: 10px; color: #9ca3af; margin-top: 8px;">
            © {{ new Date().getFullYear() }} William Gallëti Tech. Todos os direitos reservados.
          </p>
        </div>
      </div>

      <!-- Regular Page Content -->
      <div ref="resultsContainer" class="space-y-6 sm:space-y-8">
        <!-- Header -->
        <div class="text-center animate-fade-in-up">
          <div class="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center mx-auto mb-4">
            <Trophy class="h-10 w-10 sm:h-12 sm:w-12 text-primary-foreground" />
          </div>
          <h2 class="text-2xl sm:text-3xl font-bold mb-2 sm:mb-4">Seus Resultados</h2>
          <p class="text-base sm:text-lg text-muted-foreground mb-2">
            Análise das suas 12 Camadas da Personalidade
          </p>
          <div class="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-sm text-muted-foreground">
            <span class="flex items-center">
              <Clock class="mr-1 h-4 w-4" />
              {{ testStore.testDuration }} minutos
            </span>
            <span class="hidden sm:inline">•</span>
            <span class="flex items-center">
              <Calendar class="mr-1 h-4 w-4" />
              {{ new Date().toLocaleDateString('pt-BR') }}
            </span>
          </div>
        </div>

        <!-- Dominant Layer Card -->
        <Card class="border-primary shadow-lg animate-bounce-in">
          <CardHeader class="text-center p-4 sm:p-6">
            <div class="space-y-3 sm:space-y-4">
              <div class="w-16 h-16 sm:w-20 sm:h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Crown class="h-8 w-8 sm:h-10 sm:w-10 text-primary" />
              </div>
              <div>
                <div class="text-sm text-muted-foreground mb-2">Camada Dominante</div>
                <h3 class="text-xl sm:text-2xl font-bold text-primary mb-2">
                  {{ testStore.dominantLayer.name }}
                </h3>
                <div class="text-lg font-semibold">
                  Pontuação: {{ testStore.layerScores[testStore.dominantLayer.id] }}/15
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent class="p-4 sm:p-6 pt-0">
            <div class="space-y-4">
              <p class="text-center text-muted-foreground leading-relaxed">
                {{ testStore.dominantLayer.description }}
              </p>
              <div class="bg-muted/30 p-4 rounded-lg">
                <h4 class="font-semibold mb-2 flex items-center">
                  <Lightbulb class="mr-2 h-4 w-4" />
                  Dica para Superação
                </h4>
                <p class="text-sm leading-relaxed">{{ testStore.dominantLayer.overcomeTip }}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <!-- Top 3 Layers -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 animate-slide-in-right">
          <Card v-for="(layer, index) in testStore.topThreeLayers" :key="layer.id" 
                :class="[
                  'transition-all duration-300 hover:shadow-lg hover:-translate-y-1',
                  index === 0 ? 'border-primary' : 
                  index === 1 ? 'border-yellow-500' : 'border-orange-500'
                ]">
            <CardHeader class="p-4 sm:p-6 pb-3">
              <div class="text-center space-y-2">
                <div class="flex items-center justify-center">
                  <div :class="[
                    'w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm',
                    index === 0 ? 'bg-primary' :
                    index === 1 ? 'bg-yellow-500' : 'bg-orange-500'
                  ]">
                    {{ index + 1 }}
                  </div>
                </div>
                <div class="text-sm text-muted-foreground">{{ index + 1 }}ª Posição</div>
                <h4 class="font-semibold text-sm sm:text-base leading-tight">{{ layer.name }}</h4>
                <div class="text-lg font-bold">{{ testStore.layerScores[layer.id] }}/15</div>
              </div>
            </CardHeader>
          </Card>
        </div>

        <!-- Chart Section -->
        <Card class="animate-slide-in-left">
          <CardHeader class="p-4 sm:p-6">
            <h3 class="text-lg sm:text-xl font-semibold text-center flex items-center justify-center">
              <BarChart3 class="mr-2 h-5 w-5" />
              Pontuação por Camada
            </h3>
          </CardHeader>
          <CardContent class="p-4 sm:p-6 pt-0">
            <div class="space-y-3 sm:space-y-4">
              <div v-for="layer in layers" :key="layer.id" 
                   class="flex items-center space-x-3 sm:space-x-4 p-2 rounded-lg hover:bg-muted/30 transition-colors">
                <div class="w-6 sm:w-8 text-sm font-medium text-center flex-shrink-0">{{ layer.id }}</div>
                <div class="flex-1 min-w-0">
                  <div class="flex justify-between items-center mb-1">
                    <span class="text-sm font-medium truncate pr-2">{{ layer.name }}</span>
                    <span class="text-sm text-muted-foreground flex-shrink-0">
                      {{ testStore.layerScores[layer.id] }}/15
                    </span>
                  </div>
                  <div class="w-full bg-secondary rounded-full h-2 sm:h-3">
                    <div 
                      class="h-full rounded-full transition-all duration-1000 ease-out"
                      :class="testStore.getBarColor(layer.id)"
                      :style="{ width: `${(testStore.layerScores[layer.id] / 15) * 100}%` }"
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <!-- Actions -->
        <div class="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center animate-fade-in">
          <Button @click="restartTest" variant="outline" class="w-full sm:w-auto">
            <RotateCcw class="mr-2 h-4 w-4" />
            Refazer Teste
          </Button>
          <Button @click="copyResults" variant="outline" class="w-full sm:w-auto">
            <Copy class="mr-2 h-4 w-4" />
            Copiar Resultado
          </Button>
          <Button @click="exportToPDF" :disabled="isExporting" class="w-full sm:w-auto">
            <Loader2 v-if="isExporting" class="mr-2 h-4 w-4 animate-spin" />
            <Download v-else class="mr-2 h-4 w-4" />
            {{ isExporting ? 'Gerando...' : 'Exportar PDF' }}
          </Button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { 
  Lightbulb, 
  RotateCcw, 
  Copy, 
  Download, 
  Trophy, 
  Crown, 
  BarChart3,
  Clock,
  Calendar,
  AlertCircle,
  Home,
  Loader2
} from 'lucide-vue-next'
import { generatePDF, isPDFSupported } from '../utils/pdfGenerator'
import { useTestStore } from '../stores/test'
import Card from '../components/ui/Card.vue'
import CardHeader from '../components/ui/CardHeader.vue'
import CardContent from '../components/ui/CardContent.vue'
import Button from '../components/ui/Button.vue'
import { layers } from '../data/questions'

const router = useRouter()
const testStore = useTestStore()
const resultsContainer = ref(null)
const pdfContainer = ref(null)
const isExporting = ref(false)

const getBarColorForPDF = (layerId) => {
  const score = testStore.layerScores[layerId]
  if (score >= 12) return '#10b981' // green-500
  if (score >= 9) return '#eab308'  // yellow-500
  if (score >= 6) return '#f97316'  // orange-500
  return '#ef4444' // red-500
}

const restartTest = () => {
  if (confirm('Tem certeza que deseja iniciar uma nova avaliação? Todos os dados atuais serão perdidos.')) {
    testStore.resetTest()
    router.push('/')
  }
}

const copyResults = async () => {
  const resultText = testStore.generateResultText()
  try {
    await navigator.clipboard.writeText(resultText)
    alert('Resultado copiado para a área de transferência!')
  } catch (err) {
    console.error('Erro ao copiar:', err)
    alert('Erro ao copiar resultado. Tente novamente.')
  }
}

const exportToPDF = async () => {
  if (!isPDFSupported()) {
    alert('Exportação PDF não suportada neste navegador.')
    return
  }
  
  if (!pdfContainer.value) {
    alert('Erro: Elemento PDF não encontrado.')
    return
  }
  
  isExporting.value = true
  
  try {
    // Generate filename with timestamp
    const timestamp = new Date().toISOString().slice(0, 10)
    const filename = `teste-personalidade-${timestamp}.pdf`
    
    // Use the optimized PDF generator
    await generatePDF('pdf-results-container', filename)
    
  } catch (error) {
    console.error('Erro ao gerar PDF:', error)
    alert('Erro ao gerar PDF. Tente novamente.')
  } finally {
    isExporting.value = false
  }
}

onMounted(() => {
  // If no results, redirect to home
  if (!testStore.isTestCompleted && !testStore.hasAnswers) {
    router.push('/')
  }
})
</script>

<style scoped>
.pdf-version {
  font-family: 'Poppins', sans-serif !important;
}

.pdf-version * {
  box-sizing: border-box;
}
</style> 