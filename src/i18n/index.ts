import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      // Chat Widget
      'chat.welcome': "Hi! I'm your AI customer support assistant. I can help you with order status, returns, refunds, shipping questions, and more. How can I assist you today?",
      'chat.placeholder': 'Type your message...',
      'chat.send': 'Send',
      'chat.typing': 'AI is typing...',
      'chat.escalate': 'Talk to Human',
      'chat.escalated': 'Your conversation has been escalated to our human support team. They will contact you shortly.',
      'chat.satisfaction': 'How was your experience?',
      'chat.thankYou': 'Thank you for your feedback!',
      
      // Order related
      'order.found': 'I found your order! Here are the details:',
      'order.notFound': "I couldn't find an order with that number. Please check the order number or try providing your email address.",
      'order.status': 'Order Status',
      'order.items': 'Items',
      'order.total': 'Total',
      'order.date': 'Order Date',
      'order.tracking': 'Tracking',
      'order.refund': 'Request Refund',
      'order.refundSuccess': 'Great! I\'ve successfully processed your refund of ${{amount}}. You should see the refund in your account within 3-5 business days.',
      'order.refundError': 'I\'m sorry, there was an issue processing your refund. Please contact our support team directly for assistance.',
      
      // Common responses
      'response.shipping': 'For shipping questions: Standard delivery takes 3-5 business days, while express shipping takes 1-2 business days. Would you like to track a specific order?',
      'response.returns': 'I understand you\'d like to process a return or refund. I can help you with that! Please provide your order number so I can look up your purchase details.',
      'response.orderStatus': 'I can help you check your order status! Please provide your order number (e.g., ORD-2024-001) or email address.',
      'response.fallback': 'I\'m here to help! I can assist you with order status, returns, refunds, shipping questions, and more. What would you like to know?',
      
      // Admin Dashboard
      'admin.title': 'AI Support Admin',
      'admin.general': 'General',
      'admin.integrations': 'Integrations',
      'admin.branding': 'Branding',
      'admin.analytics': 'Analytics',
      'admin.responses': 'Responses',
      'admin.preview': 'Preview',
      'admin.save': 'Save Changes',
      'admin.saving': 'Saving...',
      'admin.saved': 'Saved!',
      
      // Analytics
      'analytics.totalChats': 'Total Chats',
      'analytics.resolutionRate': 'Resolution Rate',
      'analytics.avgResponseTime': 'Avg Response Time',
      'analytics.escalationRate': 'Escalation Rate',
      'analytics.topQuestions': 'Top Questions',
      'analytics.dailyActivity': 'Daily Activity',
      'analytics.languageDistribution': 'Language Distribution',
      
      // Branding
      'branding.companyName': 'Company Name',
      'branding.logo': 'Company Logo URL',
      'branding.primaryColor': 'Primary Color',
      'branding.secondaryColor': 'Secondary Color',
      'branding.accentColor': 'Accent Color',
      'branding.preview': 'Preview',
      
      // Features
      'features.orderLookup': 'Order Lookup',
      'features.refundProcessing': 'Refund Processing',
      'features.aiResponses': 'AI Responses',
      'features.whatsappNotifications': 'WhatsApp Notifications',
      'features.humanEscalation': 'Human Escalation',
      'features.multiLanguage': 'Multi Language'
    }
  },
  es: {
    translation: {
      // Chat Widget
      'chat.welcome': '¡Hola! Soy tu asistente de soporte al cliente con IA. Puedo ayudarte con el estado de pedidos, devoluciones, reembolsos, preguntas de envío y más. ¿Cómo puedo asistirte hoy?',
      'chat.placeholder': 'Escribe tu mensaje...',
      'chat.send': 'Enviar',
      'chat.typing': 'IA está escribiendo...',
      'chat.escalate': 'Hablar con Humano',
      'chat.escalated': 'Tu conversación ha sido escalada a nuestro equipo de soporte humano. Te contactarán pronto.',
      'chat.satisfaction': '¿Cómo fue tu experiencia?',
      'chat.thankYou': '¡Gracias por tu comentario!',
      
      // Order related
      'order.found': '¡Encontré tu pedido! Aquí están los detalles:',
      'order.notFound': 'No pude encontrar un pedido con ese número. Por favor verifica el número de pedido o intenta proporcionar tu dirección de correo.',
      'order.status': 'Estado del Pedido',
      'order.items': 'Artículos',
      'order.total': 'Total',
      'order.date': 'Fecha del Pedido',
      'order.tracking': 'Seguimiento',
      'order.refund': 'Solicitar Reembolso',
      'order.refundSuccess': '¡Excelente! He procesado exitosamente tu reembolso de ${{amount}}. Deberías ver el reembolso en tu cuenta dentro de 3-5 días hábiles.',
      'order.refundError': 'Lo siento, hubo un problema procesando tu reembolso. Por favor contacta directamente a nuestro equipo de soporte.',
      
      // Common responses
      'response.shipping': 'Para preguntas de envío: La entrega estándar toma 3-5 días hábiles, mientras que el envío express toma 1-2 días hábiles. ¿Te gustaría rastrear un pedido específico?',
      'response.returns': 'Entiendo que te gustaría procesar una devolución o reembolso. ¡Puedo ayudarte con eso! Por favor proporciona tu número de pedido para buscar los detalles de tu compra.',
      'response.orderStatus': '¡Puedo ayudarte a verificar el estado de tu pedido! Por favor proporciona tu número de pedido (ej. ORD-2024-001) o dirección de correo.',
      'response.fallback': '¡Estoy aquí para ayudar! Puedo asistirte con estado de pedidos, devoluciones, reembolsos, preguntas de envío y más. ¿Qué te gustaría saber?',
      
      // Admin Dashboard
      'admin.title': 'Admin de Soporte IA',
      'admin.general': 'General',
      'admin.integrations': 'Integraciones',
      'admin.branding': 'Marca',
      'admin.analytics': 'Analíticas',
      'admin.responses': 'Respuestas',
      'admin.preview': 'Vista Previa',
      'admin.save': 'Guardar Cambios',
      'admin.saving': 'Guardando...',
      'admin.saved': '¡Guardado!',
      
      // Analytics
      'analytics.totalChats': 'Chats Totales',
      'analytics.resolutionRate': 'Tasa de Resolución',
      'analytics.avgResponseTime': 'Tiempo Promedio de Respuesta',
      'analytics.escalationRate': 'Tasa de Escalación',
      'analytics.topQuestions': 'Preguntas Principales',
      'analytics.dailyActivity': 'Actividad Diaria',
      'analytics.languageDistribution': 'Distribución de Idiomas',
      
      // Branding
      'branding.companyName': 'Nombre de la Empresa',
      'branding.logo': 'URL del Logo de la Empresa',
      'branding.primaryColor': 'Color Primario',
      'branding.secondaryColor': 'Color Secundario',
      'branding.accentColor': 'Color de Acento',
      'branding.preview': 'Vista Previa',
      
      // Features
      'features.orderLookup': 'Búsqueda de Pedidos',
      'features.refundProcessing': 'Procesamiento de Reembolsos',
      'features.aiResponses': 'Respuestas IA',
      'features.whatsappNotifications': 'Notificaciones WhatsApp',
      'features.humanEscalation': 'Escalación Humana',
      'features.multiLanguage': 'Multi Idioma'
    }
  },
  it: {
    translation: {
      // Chat Widget
      'chat.welcome': 'Ciao! Sono il tuo assistente di supporto clienti AI. Posso aiutarti con lo stato degli ordini, resi, rimborsi, domande sulla spedizione e altro. Come posso assisterti oggi?',
      'chat.placeholder': 'Scrivi il tuo messaggio...',
      'chat.send': 'Invia',
      'chat.typing': 'AI sta scrivendo...',
      'chat.escalate': 'Parla con Umano',
      'chat.escalated': 'La tua conversazione è stata escalata al nostro team di supporto umano. Ti contatteranno presto.',
      'chat.satisfaction': 'Com\'è stata la tua esperienza?',
      'chat.thankYou': 'Grazie per il tuo feedback!',
      
      // Order related
      'order.found': 'Ho trovato il tuo ordine! Ecco i dettagli:',
      'order.notFound': 'Non sono riuscito a trovare un ordine con quel numero. Per favore controlla il numero dell\'ordine o prova a fornire il tuo indirizzo email.',
      'order.status': 'Stato Ordine',
      'order.items': 'Articoli',
      'order.total': 'Totale',
      'order.date': 'Data Ordine',
      'order.tracking': 'Tracciamento',
      'order.refund': 'Richiedi Rimborso',
      'order.refundSuccess': 'Ottimo! Ho elaborato con successo il tuo rimborso di ${{amount}}. Dovresti vedere il rimborso nel tuo account entro 3-5 giorni lavorativi.',
      'order.refundError': 'Mi dispiace, c\'è stato un problema nell\'elaborare il tuo rimborso. Per favore contatta direttamente il nostro team di supporto.',
      
      // Common responses
      'response.shipping': 'Per domande sulla spedizione: La consegna standard richiede 3-5 giorni lavorativi, mentre la spedizione express richiede 1-2 giorni lavorativi. Vorresti tracciare un ordine specifico?',
      'response.returns': 'Capisco che vorresti elaborare un reso o rimborso. Posso aiutarti con quello! Per favore fornisci il tuo numero d\'ordine così posso cercare i dettagli del tuo acquisto.',
      'response.orderStatus': 'Posso aiutarti a controllare lo stato del tuo ordine! Per favore fornisci il tuo numero d\'ordine (es. ORD-2024-001) o indirizzo email.',
      'response.fallback': 'Sono qui per aiutare! Posso assisterti con stato ordini, resi, rimborsi, domande sulla spedizione e altro. Cosa vorresti sapere?',
      
      // Admin Dashboard
      'admin.title': 'Admin Supporto AI',
      'admin.general': 'Generale',
      'admin.integrations': 'Integrazioni',
      'admin.branding': 'Branding',
      'admin.analytics': 'Analitiche',
      'admin.responses': 'Risposte',
      'admin.preview': 'Anteprima',
      'admin.save': 'Salva Modifiche',
      'admin.saving': 'Salvando...',
      'admin.saved': 'Salvato!',
      
      // Analytics
      'analytics.totalChats': 'Chat Totali',
      'analytics.resolutionRate': 'Tasso di Risoluzione',
      'analytics.avgResponseTime': 'Tempo Medio di Risposta',
      'analytics.escalationRate': 'Tasso di Escalation',
      'analytics.topQuestions': 'Domande Principali',
      'analytics.dailyActivity': 'Attività Giornaliera',
      'analytics.languageDistribution': 'Distribuzione Linguaggi',
      
      // Branding
      'branding.companyName': 'Nome Azienda',
      'branding.logo': 'URL Logo Azienda',
      'branding.primaryColor': 'Colore Primario',
      'branding.secondaryColor': 'Colore Secondario',
      'branding.accentColor': 'Colore Accento',
      'branding.preview': 'Anteprima',
      
      // Features
      'features.orderLookup': 'Ricerca Ordini',
      'features.refundProcessing': 'Elaborazione Rimborsi',
      'features.aiResponses': 'Risposte AI',
      'features.whatsappNotifications': 'Notifiche WhatsApp',
      'features.humanEscalation': 'Escalation Umana',
      'features.multiLanguage': 'Multi Lingua'
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    debug: false,
    interpolation: {
      escapeValue: false
    },
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage']
    }
  });

export default i18n;