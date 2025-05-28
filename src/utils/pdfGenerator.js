// Lazy loading das bibliotecas PDF para reduzir o bundle inicial
let jsPDF = null
let html2canvas = null

const loadPDFLibraries = async () => {
  if (!jsPDF || !html2canvas) {
    const [jsPDFModule, html2canvasModule] = await Promise.all([
      import(/* webpackChunkName: "jspdf" */ 'jspdf'),
      import(/* webpackChunkName: "html2canvas" */ 'html2canvas')
    ])
    
    jsPDF = jsPDFModule.default
    html2canvas = html2canvasModule.default
  }
  
  return { jsPDF, html2canvas }
}

export const generatePDF = async (elementId, filename = 'personality-test-results.pdf') => {
  try {
    // Load libraries only when needed
    const { jsPDF: PDF, html2canvas: canvas } = await loadPDFLibraries()
    
    const element = document.getElementById(elementId)
    if (!element) {
      throw new Error('Element not found')
    }

    // Show the PDF version
    element.style.display = 'block'
    
    // Wait for any images or fonts to load
    await new Promise(resolve => setTimeout(resolve, 100))
    
    const canvasElement = await canvas(element, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#ffffff',
      width: 794,
      height: element.scrollHeight,
      scrollX: 0,
      scrollY: 0,
      windowWidth: 794,
      windowHeight: element.scrollHeight
    })
    
    // Hide the PDF version again
    element.style.display = 'none'
    
    const imgData = canvasElement.toDataURL('image/png', 1.0)
    const imgWidth = 210 // A4 width in mm
    const pageHeight = 297 // A4 height in mm
    const imgHeight = (canvasElement.height * imgWidth) / canvasElement.width
    let heightLeft = imgHeight
    
    const pdf = new PDF('p', 'mm', 'a4')
    let position = 0
    
    // Add first page
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight, '', 'FAST')
    heightLeft -= pageHeight
    
    // Add additional pages if needed
    while (heightLeft >= 0) {
      position = heightLeft - imgHeight
      pdf.addPage()
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight, '', 'FAST')
      heightLeft -= pageHeight
    }
    
    pdf.save(filename)
    return true
  } catch (error) {
    console.error('Error generating PDF:', error)
    throw error
  }
}

export const isPDFSupported = () => {
  return typeof window !== 'undefined' && 'HTMLCanvasElement' in window
} 