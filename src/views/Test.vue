<template>
  <div class="max-w-2xl mx-auto">
    <!-- Progress Section -->
    <div class="mb-6 sm:mb-8 animate-fade-in">
      <div class="flex justify-between items-center mb-3">
        <span class="text-sm text-muted-foreground font-medium">
          Pergunta {{ testStore.currentQuestionIndex + 1 }} de {{ questions.length }}
        </span>
        <span class="text-sm text-muted-foreground font-medium">
          {{ Math.round(testStore.progress) }}%
        </span>
      </div>
      <Progress :value="testStore.progress" class="h-2 sm:h-3" />
      
      <!-- Layer indicator -->
      <div class="mt-3 flex items-center justify-center">
        <div class="bg-muted/50 px-3 py-1 rounded-full">
          <span class="text-xs sm:text-sm text-muted-foreground font-medium">
            {{ testStore.getCurrentLayer().name }}
          </span>
        </div>
      </div>
    </div>

    <!-- Question Card -->
    <Transition name="slide-left" mode="out-in">
      <Card :key="testStore.currentQuestionIndex" class="mb-6 sm:mb-8 animate-scale-in">
        <CardHeader class="p-4 sm:p-6">
          <div class="text-center space-y-3 sm:space-y-4">
            <div class="w-12 h-12 sm:w-16 sm:h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
              <span class="text-lg sm:text-xl font-bold text-primary">
                {{ testStore.currentQuestionIndex + 1 }}
              </span>
            </div>
            <h2 class="text-lg sm:text-xl font-semibold leading-relaxed text-foreground px-2">
              {{ testStore.currentQuestion.text }}
            </h2>
          </div>
        </CardHeader>
        
        <CardContent class="p-4 sm:p-6 pt-0">
          <div class="space-y-3 sm:space-y-4">
            <Button
              v-for="option in answerOptions"
              :key="option.value"
              :variant="selectedAnswer === option.value ? 'default' : 'outline'"
              @click="selectAnswer(option.value)"
              class="w-full justify-start text-left h-auto py-4 px-4 sm:px-6 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
              :class="selectedAnswer === option.value ? 'ring-2 ring-primary/20' : ''"
            >
              <div class="flex items-center w-full">
                <div class="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 flex items-center justify-center mr-3 sm:mr-4 text-sm sm:text-base font-medium transition-all"
                     :class="selectedAnswer === option.value ? 'border-primary-foreground bg-primary-foreground text-primary scale-110' : 'border-current'">
                  {{ option.value }}
                </div>
                <span class="text-sm sm:text-base font-medium">{{ option.label }}</span>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    </Transition>

    <!-- Navigation -->
    <div class="flex justify-between items-center gap-3 sm:gap-4 animate-slide-in-up">
      <Button
        variant="outline"
        @click="goBack"
        :disabled="!testStore.canGoBack"
        class="flex-1 sm:flex-none sm:min-w-[120px] py-3"
      >
        <ChevronLeft class="mr-2 h-4 w-4" />
        <span class="hidden sm:inline">Voltar</span>
        <span class="sm:hidden">Anterior</span>
      </Button>
      
      <div class="flex items-center space-x-2 text-xs text-muted-foreground">
        <div class="flex space-x-1">
          <div v-for="i in Math.ceil(questions.length / 12)" :key="i"
               class="w-2 h-2 rounded-full transition-colors"
               :class="Math.floor(testStore.currentQuestionIndex / 3) + 1 >= i ? 'bg-primary' : 'bg-muted'">
          </div>
        </div>
      </div>
      
      <Button
        @click="goNext"
        :disabled="!testStore.canGoNext"
        class="flex-1 sm:flex-none sm:min-w-[120px] py-3"
        :class="testStore.canGoNext ? 'animate-pulse' : ''"
      >
        <span class="hidden sm:inline">{{ testStore.isLastQuestion ? 'Finalizar' : 'Próxima' }}</span>
        <span class="sm:hidden">{{ testStore.isLastQuestion ? 'Fim' : 'Próx' }}</span>
        <ChevronRight v-if="!testStore.isLastQuestion" class="ml-2 h-4 w-4" />
        <Check v-else class="ml-2 h-4 w-4" />
      </Button>
    </div>

    <!-- Quick navigation (mobile) -->
    <div class="mt-6 sm:hidden">
      <div class="bg-muted/30 rounded-lg p-3">
        <div class="flex justify-between items-center text-xs text-muted-foreground">
          <span>Camada {{ testStore.getCurrentLayer().id }}/12</span>
          <span>{{ testStore.totalAnswers }}/36 respondidas</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ChevronLeft, ChevronRight, Check } from 'lucide-vue-next'
import { useTestStore } from '../stores/test'
import Card from '../components/ui/Card.vue'
import CardHeader from '../components/ui/CardHeader.vue'
import CardContent from '../components/ui/CardContent.vue'
import Button from '../components/ui/Button.vue'
import Progress from '../components/ui/Progress.vue'
import Transition from '../components/ui/Transition.vue'
import { questions, answerOptions } from '../data/questions'

const router = useRouter()
const testStore = useTestStore()
const selectedAnswer = ref(null)

// Watch for question changes to update selected answer
watch(() => testStore.currentQuestionIndex, () => {
  selectedAnswer.value = testStore.getAnswerForCurrentQuestion()
}, { immediate: true })

const selectAnswer = (value) => {
  selectedAnswer.value = value
  testStore.setAnswer(testStore.currentQuestion.id, value)
  
  // Auto-advance after a short delay for better UX
  setTimeout(() => {
    if (!testStore.isLastQuestion) {
      // Optional: auto-advance to next question
      // goNext()
    }
  }, 300)
}

const goNext = () => {
  if (testStore.isLastQuestion) {
    testStore.completeTest()
    router.push('/results')
  } else {
    testStore.goToNextQuestion()
  }
}

const goBack = () => {
  testStore.goToPreviousQuestion()
}

onMounted(() => {
  // Check if test is already completed
  if (testStore.isTestCompleted && testStore.totalAnswers === 36) {
    router.push('/results')
    return
  }
  
  // If no test started and no answers, redirect to home
  if (!testStore.testStartTime && !testStore.hasAnswers) {
    router.push('/')
    return
  }
  
  // If test has answers but no start time, set start time
  if (testStore.hasAnswers && !testStore.testStartTime) {
    testStore.testStartTime = Date.now()
  }
})
</script>

<style scoped>
.slide-left-enter-active,
.slide-left-leave-active {
  transition: all 0.3s ease;
}

.slide-left-enter-from {
  opacity: 0;
  transform: translateX(30px);
}

.slide-left-leave-to {
  opacity: 0;
  transform: translateX(-30px);
}

.animate-slide-in-up {
  animation: slideInUp 0.4s ease-out;
}

@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style> 