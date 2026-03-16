import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

const cleanUrlRewrites = {
  '/services': '/services.html',
  '/solutions': '/solutions.html',
  '/products': '/products.html',
  '/technologies': '/technologies.html',
  '/industries': '/industries.html',
  '/about': '/about.html',
  '/careers': '/careers.html',
  '/resources': '/resources.html',
  '/contact': '/contact.html',
  '/products/ai-healthcare-inventory-copilot': '/products/ai-healthcare-inventory-copilot.html',
  '/products/patient-appointment-ai-assistant': '/products/patient-appointment-ai-assistant.html',
  '/products/prescription-reminder-ai': '/products/prescription-reminder-ai.html',
  '/products/medical-supply-demand-forecasting': '/products/medical-supply-demand-forecasting.html',
  '/technologies/sap': '/technologies/sap.html',
  '/technologies/netsuite': '/technologies/netsuite.html',
  '/technologies/dynamics365': '/technologies/dynamics365.html',
  '/technologies/workday': '/technologies/workday.html',
  '/technologies/aws': '/technologies/aws.html',
  '/technologies/azure': '/technologies/azure.html',
  '/technologies/google-cloud': '/technologies/google-cloud.html',
  '/technologies/ibm-cloud': '/technologies/ibm-cloud.html',
  '/technologies/salesforce': '/technologies/salesforce.html',
  '/technologies/servicenow': '/technologies/servicenow.html',
  '/technologies/hubspot': '/technologies/hubspot.html',
  '/technologies/zendesk': '/technologies/zendesk.html',
  '/technologies/snowflake': '/technologies/snowflake.html',
  '/technologies/databricks': '/technologies/databricks.html',
  '/technologies/powerbi': '/technologies/powerbi.html',
  '/technologies/tableau': '/technologies/tableau.html',
}

function mpaRewrites() {
  return {
    name: 'mpa-clean-url-rewrites',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const path = req.url?.split('?')[0] || ''
        const target = cleanUrlRewrites[path]
        if (target) {
          req.url = target
        }
        next()
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), mpaRewrites()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        products: resolve(__dirname, 'products.html'),
        'products/ai-healthcare-inventory-copilot': resolve(__dirname, 'products/ai-healthcare-inventory-copilot.html'),
        'products/patient-appointment-ai-assistant': resolve(__dirname, 'products/patient-appointment-ai-assistant.html'),
        'products/prescription-reminder-ai': resolve(__dirname, 'products/prescription-reminder-ai.html'),
        'products/medical-supply-demand-forecasting': resolve(__dirname, 'products/medical-supply-demand-forecasting.html'),
        technologies: resolve(__dirname, 'technologies.html'),
        'technologies/sap': resolve(__dirname, 'technologies/sap.html'),
        'technologies/netsuite': resolve(__dirname, 'technologies/netsuite.html'),
        'technologies/dynamics365': resolve(__dirname, 'technologies/dynamics365.html'),
        'technologies/workday': resolve(__dirname, 'technologies/workday.html'),
        'technologies/aws': resolve(__dirname, 'technologies/aws.html'),
        'technologies/azure': resolve(__dirname, 'technologies/azure.html'),
        'technologies/google-cloud': resolve(__dirname, 'technologies/google-cloud.html'),
        'technologies/ibm-cloud': resolve(__dirname, 'technologies/ibm-cloud.html'),
        'technologies/salesforce': resolve(__dirname, 'technologies/salesforce.html'),
        'technologies/servicenow': resolve(__dirname, 'technologies/servicenow.html'),
        'technologies/hubspot': resolve(__dirname, 'technologies/hubspot.html'),
        'technologies/zendesk': resolve(__dirname, 'technologies/zendesk.html'),
        'technologies/snowflake': resolve(__dirname, 'technologies/snowflake.html'),
        'technologies/databricks': resolve(__dirname, 'technologies/databricks.html'),
        'technologies/powerbi': resolve(__dirname, 'technologies/powerbi.html'),
        'technologies/tableau': resolve(__dirname, 'technologies/tableau.html'),
        services: resolve(__dirname, 'services.html'),
        solutions: resolve(__dirname, 'solutions.html'),
        industries: resolve(__dirname, 'industries.html'),
        about: resolve(__dirname, 'about.html'),
        careers: resolve(__dirname, 'careers.html'),
        resources: resolve(__dirname, 'resources.html'),
        contact: resolve(__dirname, 'contact.html'),
      },
    },
  },
})
