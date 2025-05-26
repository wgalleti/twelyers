import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { questions, layers } from '../data/questions'

export const useTestStore = defineStore('test', () => {
  // State
  const answers = ref({})
  const currentQuestionIndex = ref(0)
  const isTestCompleted = ref(false)
  const testStartTime = ref(null)
  const testEndTime = ref(null)

  // Getters
  const currentQuestion = computed(() => questions[currentQuestionIndex.value])
  const isLastQuestion = computed(() => currentQuestionIndex.value === questions.length - 1)
  const progress = computed(() => ((currentQuestionIndex.value + 1) / questions.length) * 100)
  const hasAnswers = computed(() => Object.keys(answers.value).length > 0)
  const totalAnswers = computed(() => Object.keys(answers.value).length)
  
  const layerScores = computed(() => {
    const scores = {}
    
    // Initialize scores
    layers.forEach(layer => {
      scores[layer.id] = 0
    })
    
    // Calculate scores for each layer
    questions.forEach(question => {
      const answer = answers.value[question.id]
      if (answer) {
        scores[question.layerId] += answer
      }
    })
    
    return scores
  })

  const topThreeLayers = computed(() => {
    return layers
      .map(layer => ({ ...layer, score: layerScores.value[layer.id] }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
  })

  const dominantLayer = computed(() => topThreeLayers.value[0] || layers[0])

  const testDuration = computed(() => {
    if (testStartTime.value && testEndTime.value) {
      return Math.round((testEndTime.value - testStartTime.value) / 1000 / 60) // minutes
    }
    return 0
  })

  // Actions
  const setAnswer = (questionId, value) => {
    answers.value[questionId] = value
  }

  const getCurrentLayer = () => {
    const layerId = currentQuestion.value.layerId
    return layers.find(layer => layer.id === layerId)
  }

  const goToNextQuestion = () => {
    if (!isLastQuestion.value) {
      currentQuestionIndex.value++
    }
  }

  const goToPreviousQuestion = () => {
    if (currentQuestionIndex.value > 0) {
      currentQuestionIndex.value--
    }
  }

  const goToQuestion = (index) => {
    if (index >= 0 && index < questions.length) {
      currentQuestionIndex.value = index
    }
  }

  const startTest = () => {
    resetTest()
    testStartTime.value = Date.now()
  }

  const completeTest = () => {
    isTestCompleted.value = true
    testEndTime.value = Date.now()
  }

  const resetTest = () => {
    answers.value = {}
    currentQuestionIndex.value = 0
    isTestCompleted.value = false
    testStartTime.value = null
    testEndTime.value = null
  }

  const getAnswerForCurrentQuestion = () => {
    return answers.value[currentQuestion.value.id] || null
  }

  const canGoBack = computed(() => currentQuestionIndex.value > 0)
  const canGoNext = computed(() => {
    const currentAnswer = answers.value[currentQuestion.value.id]
    return currentAnswer !== undefined && currentAnswer !== null
  })

  const getBarColor = (layerId) => {
    const score = layerScores.value[layerId]
    if (score >= 12) return 'bg-green-500'
    if (score >= 9) return 'bg-yellow-500'
    if (score >= 6) return 'bg-orange-500'
    return 'bg-red-500'
  }

  const generateResultText = () => {
    let text = 'TESTE DAS 12 CAMADAS DA PERSONALIDADE - RESULTADOS\n\n'
    text += `Camada Dominante: ${dominantLayer.value.name} (${layerScores.value[dominantLayer.value.id]}/15)\n`
    text += `Descrição: ${dominantLayer.value.description}\n`
    text += `Dica: ${dominantLayer.value.overcomeTip}\n\n`
    text += 'PONTUAÇÕES POR CAMADA:\n'
    
    topThreeLayers.value.forEach((layer, index) => {
      text += `${index + 1}. ${layer.name}: ${layer.score}/15\n`
    })
    
    text += `\nTempo de teste: ${testDuration.value} minutos\n`
    text += `Data: ${new Date().toLocaleDateString('pt-BR')}\n`
    
    return text
  }

  return {
    // State
    answers,
    currentQuestionIndex,
    isTestCompleted,
    testStartTime,
    testEndTime,
    
    // Getters
    currentQuestion,
    isLastQuestion,
    progress,
    hasAnswers,
    totalAnswers,
    layerScores,
    topThreeLayers,
    dominantLayer,
    testDuration,
    canGoBack,
    canGoNext,
    
    // Actions
    setAnswer,
    getCurrentLayer,
    goToNextQuestion,
    goToPreviousQuestion,
    goToQuestion,
    startTest,
    completeTest,
    resetTest,
    getAnswerForCurrentQuestion,
    getBarColor,
    generateResultText
  }
}, {
  persist: {
    key: 'personality-test',
    storage: localStorage,
    paths: ['answers', 'currentQuestionIndex', 'isTestCompleted', 'testStartTime', 'testEndTime']
  }
}) 