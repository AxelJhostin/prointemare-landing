import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'g477g1mn',
    dataset: 'production'
  },
  deployment: {
    autoUpdates: true,
  }
})
