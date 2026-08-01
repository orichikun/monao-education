import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import AboutUs from './pages/AboutUs'
import BusinessProfile from './pages/BusinessProfile'
import Services from './pages/Services'
import IELTSMockTest from './pages/IELTSMockTest'
import Blog from './pages/Blog'
import DhakaOffice from './pages/DhakaOffice'
import CumillaOffice from './pages/CumillaOffice'
import JLCourse from './pages/JapaneseLanguage/JLCourse'
import N5N4 from './pages/JapaneseLanguage/N5N4'
import N5 from './pages/JapaneseLanguage/N5'
import N4 from './pages/JapaneseLanguage/N4'
import IELTSCourse from './pages/IELTSCourse/IELTSCourse'
import RoadToIELTS from './pages/IELTSCourse/RoadToIELTS'
import DayLongSession from './pages/IELTSCourse/DayLongSession'
import CrashCourse from './pages/IELTSCourse/CrashCourse'
import Japan from './pages/StudyAbroad/Japan'
import SouthKorea from './pages/StudyAbroad/SouthKorea'
import Australia from './pages/StudyAbroad/Australia'
import Canada from './pages/StudyAbroad/Canada'
import UK from './pages/StudyAbroad/UK'
import NewZealand from './pages/StudyAbroad/NewZealand'
import USA from './pages/StudyAbroad/USA'
import Malta from './pages/StudyAbroad/Malta'
import Denmark from './pages/StudyAbroad/Denmark'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />

        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/business-profile" element={<BusinessProfile />} />
        <Route path="/services" element={<Services />} />
        <Route path="/ielts-mock-test" element={<IELTSMockTest />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/dhaka-office" element={<DhakaOffice />} />
        <Route path="/cumilla-office" element={<CumillaOffice />} />

        <Route path="/japanese-language-course" element={<JLCourse />} />
        <Route path="/japanese-language-course/n5n4" element={<N5N4 />} />
        <Route path="/japanese-language-course/n5" element={<N5 />} />
        <Route path="/japanese-language-course/n4" element={<N4 />} />

        <Route path="/ielts-course" element={<IELTSCourse />} />
        <Route path="/ielts-course/road-to-ielts" element={<RoadToIELTS />} />
        <Route path="/ielts-course/day-long-session" element={<DayLongSession />} />
        <Route path="/ielts-course/crash" element={<CrashCourse />} />

        <Route path="/study-abroad/japan" element={<Japan />} />
        <Route path="/study-abroad/south-korea" element={<SouthKorea />} />
        <Route path="/study-abroad/australia" element={<Australia />} />
        <Route path="/study-abroad/canada" element={<Canada />} />
        <Route path="/study-abroad/uk" element={<UK />} />
        <Route path="/study-abroad/new-zealand" element={<NewZealand />} />
        <Route path="/study-abroad/usa" element={<USA />} />
        <Route path="/study-abroad/malta" element={<Malta />} />
        <Route path="/study-abroad/denmark" element={<Denmark />} />
      </Route>
    </Routes>
  )
}
