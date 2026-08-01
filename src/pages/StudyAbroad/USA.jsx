import StudyAbroadTemplate from './StudyAbroadTemplate'
import { countries } from '../../data/countries'

export default function USA() {
  return <StudyAbroadTemplate country={countries.find(c => c.id === 'usa')} />
}
