import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import AssessmentQuiz from './pages/AssessmentQuiz';
import Dashboard from './pages/Dashboard';
import Learn from './pages/Learn';
import Article from './pages/Article';
export default function App(){return <Routes><Route element={<Layout/>}><Route path="/" element={<LandingPage/>}/><Route path="/assessment" element={<AssessmentQuiz/>}/><Route path="/dashboard" element={<Dashboard/>}/><Route path="/learn" element={<Learn/>}/><Route path="/learn/:slug" element={<Article/>}/></Route></Routes>}
