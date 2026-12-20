import { ViteReactSSG } from 'vite-react-ssg'
import { routes } from './routes'
import './styles/global.css'

// At build time every route is rendered to its own HTML file (fast first load + SEO).
// In the browser React then "hydrates" the page so animations and clicks work.
export const createRoot = ViteReactSSG({ routes })
